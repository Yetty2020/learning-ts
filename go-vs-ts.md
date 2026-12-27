# Go vs TS

## 1. Errors
| | Go | TS |
|---|---|---|
| create | `return nil, errors.New("msg")` | `throw new Error("msg")` |
| add context | `fmt.Errorf("ctx: %w", err)` | `new Error("ctx", { cause: err })` |
| handle | `if err != nil { ... }` | `try { ... } catch (err) { ... }` |
| error text | `err.Error()` | `err.message` |
| cleanup | `defer` | `finally` |
| if ignored | carries on with bad data | crashes if nothing catches it |
| 404 counts as an error? | no, check `res.StatusCode` | no, check `res.ok` |

## 2. Making a request
| | Go | TS |
|---|---|---|
| send a GET | `res, err := http.Get(url)` | `const res = await fetch(url)` |
| waiting | the line just blocks | `await` the Promise |
| function keyword | none needed | `async function` |
| caller | `x, err := f()` | `const x = await f()` |

## 3. Reading the response
| | Go | TS |
|---|---|---|
| status code | `res.StatusCode` | `res.status` |
| success check | `res.StatusCode < 300` | `res.ok` |
| header | `res.Header.Get("X")` | `res.headers.get("X")` |
| body → text | `b, _ := io.ReadAll(res.Body)` then `string(b)` | `await res.text()` |
| body → objects | `json.Unmarshal` into a struct | `await res.json()` |
| close the body | `defer res.Body.Close()` (required) | automatic |
| read twice? | no, the body drains once | no, use `res.clone()` |