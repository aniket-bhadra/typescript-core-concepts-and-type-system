"use strict";
// const someElement2: HTMLInputElement | null = document.querySelector(".foo");
// console.log(someElement2?.value);
// const someElement1 = document.querySelector(".foo") as HTMLInputElement;
// console.log(someElement1.value);
const someElement = document.querySelector(".foo");
someElement === null || someElement === void 0 ? void 0 : someElement.addEventListener("blur", (e) => {
    //   const target: EventTarget | null = e.target;
    //   console.log(target?.value); //error
    const target = e.target;
    console.log(target === null || target === void 0 ? void 0 : target.value);
});
