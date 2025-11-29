async function createPost(text) {
  try {
    if (text.trim().length === 0) {
      throw new Error("");
    }

    const obj = {
      text,
      time: new Date(),
    };

    const res = await fetch("", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(),
    });
  } catch (e) {}
}
