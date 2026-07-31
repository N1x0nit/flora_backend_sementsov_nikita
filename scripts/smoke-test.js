const fs = require("fs");
const path = require("path");

const baseUrl = (process.env.API_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

const request = async (pathname, options = {}, expectedStatus = 200) => {
  const response = await fetch(`${baseUrl}${pathname}`, options);
  const body = await response.json();

  if (response.status !== expectedStatus) {
    throw new Error(
      `${options.method || "GET"} ${pathname}: expected ${expectedStatus}, received ${response.status}: ${JSON.stringify(body)}`,
    );
  }

  return body;
};

const run = async () => {
  await request("/api/health");
  await request("/api/bouquets");

  await request(
    "/api/bouquets",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Invalid" }),
    },
    400,
  );

  const created = await request(
    "/api/bouquets",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "API Test Bouquet",
        description: "Temporary bouquet created by the API smoke test",
        price: 42,
        category: "bright",
        label: "Test",
        alt: "Temporary test bouquet",
      }),
    },
    201,
  );

  try {
    await request(`/api/bouquets/${created.id}`);
    await request(`/api/bouquets/${created.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: 45 }),
    });
    await request(`/api/bouquets/${created.id}/favorite`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ favorite: true }),
    });

    const imagePath = path.join(
      __dirname,
      "../public/photos/bouquet_airy.webp",
    );
    const form = new FormData();
    form.append(
      "photo",
      new Blob([fs.readFileSync(imagePath)], { type: "image/webp" }),
      "bouquet.webp",
    );
    await request(`/api/bouquets/${created.id}/photo`, {
      method: "PATCH",
      body: form,
    });
  } finally {
    await request(`/api/bouquets/${created.id}`, { method: "DELETE" });
  }

  await request("/api/bouquets/999999999", {}, 404);
  console.info("All API smoke tests passed");
};

run().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
