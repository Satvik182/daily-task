
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../app");

const documentId = "DOC-101";

test("Document approval workflow", async (t) => {
  let versionNumber;

  await t.test("editor can create a valid document version", async () => {
    const response = await request(app)
      .post(`/api/documents/${documentId}/versions`)
      .set("x-role", "editor")
      .set("x-user-id", "editor01")
      .send({
        content: "Updated company leave policy content",
        changeNote: "Updated leave rules"
      });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.status, "pending");

    versionNumber = response.body.data.versionNumber;
  });

  await t.test("invalid version data is rejected", async () => {
    const response = await request(app)
      .post(`/api/documents/${documentId}/versions`)
      .set("x-role", "editor")
      .send({
        content: "Short",
        changeNote: "Fix"
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
  });

  await t.test("unauthorized user cannot create a version", async () => {
    const response = await request(app)
      .post(`/api/documents/${documentId}/versions`)
      .set("x-role", "viewer")
      .send({
        content: "Another valid document version",
        changeNote: "Updated policy"
      });

    assert.equal(response.status, 403);
  });

  await t.test("editor cannot approve a version", async () => {
    const response = await request(app)
      .post(`/api/documents/${documentId}/approve`)
      .set("x-role", "editor")
      .send({
        versionNumber,
        decision: "approved",
        comment: "Looks good"
      });

    assert.equal(response.status, 403);
  });

  await t.test("approver can approve a pending version", async () => {
    const response = await request(app)
      .post(`/api/documents/${documentId}/approve`)
      .set("x-role", "approver")
      .set("x-user-id", "approver01")
      .send({
        versionNumber,
        decision: "approved",
        comment: "Reviewed and accepted"
      });

    assert.equal(response.status, 200);
    assert.equal(response.body.data.status, "approved");
  });

  await t.test("document history contains the approved version", async () => {
    const response = await request(app)
      .get(`/api/documents/${documentId}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.data.versions.length, 1);
    assert.equal(response.body.data.versions[0].status, "approved");
  });
});
