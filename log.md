## Day 1 - 26/12/26

Go and Ts handle errors in different ways

Go: errors are returned (handed back as a value)

TS: errors are thrown (they fly out of the function)

 async function getIssueData() {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("request failed");   // 💥 stops here and flies upward
  }
  return res.json();
}


## Concept of Async and Await

async and await

A network request is slow: So JS doesn't wait by freezing. Instead, slow functions return a Promise.

A Promise is an "IOU" for a value that isn't ready yet.

async means "this function contains awaits"

async function getIssueData(): Promise<Issue[]> {
  const response = await fetch(url);   // pause #1: wait for the server
  return response.json();              // also a Promise
}

An async function always returns a Promise. That's why the return type is Promise<Issue[]>, not Issue[]. Whoever calls it gets a buzzer too, and must await it:

## An Async function always returns a Promise

The await line throws the error:

So, we need to catch the error with try/catch

## Syntax for the try and catch

try {
  // code that might fail
} catch (err) {
  // what to do if it fails
}

With finally (optional)

try {
  // code that might fail
} catch (err) {
  // runs only if something failed
} finally {
  // ALWAYS runs, whether it failed or not
}

## Throwing your own error

function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error("cannot divide by zero");   // create and throw
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (err) {
  console.log("oops:", (err as Error).message);   // "oops: cannot divide by zero"
}