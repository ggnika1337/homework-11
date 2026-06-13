// 1) წინასწარ შექმენით შემდეგი ტიპის ფოლდერები:
// /Task12
//    test/
//        main.txt
//     test2/
//         main.txt
//     main.js
//      second.txt
// და ჩაწერეთ შიგნით რენდომ ტექსტი თითოეულში თქვენი მიზანია დაწეროთ ფუნცქია რომელიც წაიკითხავს
// რეკურსიულად ყველა .txt გაფარტოების ფაილს და დაგილოგავთ სულ რამდენი სიტყვაა ყველა ფაილში ერთად, პლუს რამდენი, ხმოვანი.

const fs = require("fs/promises");
const path = require("path");


let current = {
  vowels: 0,
  words: 0,
};
async function recursiveChecking(filePath) {
  const dirs = await fs.readdir(filePath);

  for (const dir of dirs) {
    const fullDirPath = path.join(filePath, dir);
    const stat = await fs.stat(fullDirPath);

    if (stat.isDirectory()) {
      await recursiveChecking(fullDirPath);
    }

    const ext = await path.extname(fullDirPath);

    if (ext === ".txt") {
      let text = await fs.readFile(fullDirPath, "utf-8");
      current.words += text.split(" ").length;
      for (let i = 0; i < text.length; i++) {
        if ("aeiouAEIOU".includes(text[i])) {
          current.vowels++;
        }
      }
    }
  }
  return console.log(current);
}

recursiveChecking(__dirname);
