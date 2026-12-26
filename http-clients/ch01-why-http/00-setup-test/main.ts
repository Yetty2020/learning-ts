async function main() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const body = await res.json();
    console.log("status:", res.status);
    console.log(body);
  } catch (err) {
    console.log("request failed:", err);
  }
}

main();