const btn = document.querySelector(".btn");

const _input = document.querySelector(".input");

btn.addEventListener("click", (e) => {
  console.log("执行触发", e);
  console.dir(_input.value, "@_input实例");
  console.log(window, "window");
  myAPI.saveFile(_input.value);
});

const btn2 = document.querySelector("#btn2");

btn2.onclick = async () => {
  console.log("执行了");
  const data = await myAPI.readFile();
  console.log(data);
};
