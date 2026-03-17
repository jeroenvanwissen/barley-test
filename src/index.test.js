const { greet } = require("./index");

describe("greet", () => {
  test("returns default greeting", () => {
    expect(greet()).toBe("Hello, World!");
  });

  test("returns greeting with custom name", () => {
    expect(greet("Node")).toBe("Hello, Node!");
  });
});
