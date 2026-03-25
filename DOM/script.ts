// const someElement2: HTMLInputElement | null = document.querySelector(".foo");
// console.log(someElement2?.value);

// const someElement1 = document.querySelector(".foo") as HTMLInputElement;
// console.log(someElement1.value);

const someElement = document.querySelector(".foo");

someElement?.addEventListener("blur", (e) => {
  // e.target is EventTarget (generic), so it doesn't have .value

  // instead of unsafe casting like:
  // const target = e.target as HTMLInputElement | null;
  // console.log(target?.value);

  // better to safely narrow the type
  if (e.target instanceof HTMLInputElement) {
    console.log(e.target.value);
  }
});