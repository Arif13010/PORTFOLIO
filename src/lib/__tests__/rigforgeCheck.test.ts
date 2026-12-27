import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_VALID_SELECTION,
  evaluateRigforgeBuild,
  formatRigforgeTotal,
} from "../rigforgeCheck.ts";

test("passes default AM5 / DDR5 / 305 mm / 850 W build", () => {
  const res = evaluateRigforgeBuild(DEFAULT_VALID_SELECTION);
  assert.equal(res.ok, true);
  assert.equal(res.passingCount, 4);
  assert.equal(res.gpuMarginMm, 25);
  assert.equal(res.checks.socket.ok, true);
  assert.equal(res.checks.ddr.ok, true);
  assert.equal(res.checks.clearance.ok, true);
  assert.equal(res.checks.psu.ok, true);
});

test("catches socket mismatch when pairing LGA1700 CPU with AM5 board", () => {
  const res = evaluateRigforgeBuild({
    ...DEFAULT_VALID_SELECTION,
    cpuId: "core-i5-14600k",
    motherboardId: "b650-tomahawk",
  });
  assert.equal(res.ok, false);
  assert.equal(res.checks.socket.ok, false);
  assert.equal(res.checks.ddr.ok, true);
  assert.match(res.checks.socket.detail, /LGA1700.*AM5/);
});

test("catches DDR mismatch when pairing DDR5 CPU with DDR4 board", () => {
  const res = evaluateRigforgeBuild({
    ...DEFAULT_VALID_SELECTION,
    cpuId: "ryzen-7800x3d",
    motherboardId: "b550-pro",
  });
  assert.equal(res.ok, false);
  assert.equal(res.checks.ddr.ok, false);
  assert.match(res.checks.ddr.detail, /DDR5.*DDR4/);
});

test("catches GPU clearance failure when 342 mm card enters 330 mm chassis", () => {
  const res = evaluateRigforgeBuild({
    ...DEFAULT_VALID_SELECTION,
    gpuId: "rtx-4090",
    chassisId: "terra-compact",
  });
  assert.equal(res.ok, false);
  assert.equal(res.checks.clearance.ok, false);
  assert.equal(res.gpuMarginMm, -12);
  assert.match(res.checks.clearance.detail, /exceeds 330 mm chassis by 12 mm/);
});

test("catches undersized PSU under transient load with RTX 4090", () => {
  const res = evaluateRigforgeBuild({
    ...DEFAULT_VALID_SELECTION,
    gpuId: "rtx-4090",
    chassisId: "nzxt-h5-flow",
    psuId: "cx650-bronze",
  });
  assert.equal(res.ok, false);
  assert.equal(res.checks.clearance.ok, true);
  assert.equal(res.checks.psu.ok, false);
  assert.ok(res.psuMarginW < 0);
  assert.match(res.checks.psu.detail, /650 W PSU undersized/);
});

test("formats USD and INR totals deterministically", () => {
  const res = evaluateRigforgeBuild(DEFAULT_VALID_SELECTION);
  assert.equal(formatRigforgeTotal(res, "USD"), `$${res.totalUsd.toLocaleString("en-US")}`);
  assert.equal(formatRigforgeTotal(res, "INR"), `₹${res.totalInr.toLocaleString("en-IN")}`);
});
