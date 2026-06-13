// 2) შექმენით სერვერი რომელიც უპასუხებს შემდეგი ტიპის რექუესთებს:

// POST /players უნდა გაატანოთ ფეხბურთელის ყველა მონაცემები ბექენდში დაადოთ ვალიდაცია და ჩაწეროთ players.json ში.

import url from "url";
import http from "http";
import fs from "fs/promises";

const sv = http.createServer(async (request, response) => {
  const parsedUrl = url.parse(request.url);
  // console.log(parsedUrl);

  // GET  /about დააბრუნეთ რაიმე ტიპის ინფორმაცია მაგალითად, სახელი, გვარი, ჰობი და ა.შ
  if (request.method === "GET" && parsedUrl.pathname === "/about") {
    return response.end(
      JSON.stringify({
        name: "JOHN",
        lastName: "DOE",
        hobby: "CODING",
      }),
    );
  }

  // GET /players?nation=georgia უდნა დააბრუნოს მხოლოდ ქართველი ფეხბურთელები
  // GET /players?nation=germany მხოლოდ გერმანელი ფეხბურტელები და ა.შ
  if (request.method === "GET" && parsedUrl.query) {
    const nation = parsedUrl.query.split("=")[1];

    const data = await fs.readFile("players.json", "utf8");

    const filtered = JSON.parse(data).filter(
      (player) => player.country.toLowerCase() === nation.toLowerCase(),
    );

    return response.end(JSON.stringify(filtered));
  }

  // GET /players უნდა დააბრუნოს მაისივი ფეხბურთელების რომელსაც წაიკითხავთ players.json დან fs მოდულით
  if (request.method === "GET" && parsedUrl.pathname === "/players") {
    return response.end(await fs.readFile("players.json", "utf8"));
  }

  // DELETE /players/1 წაშლის კონკრეტულ ფეღბურთელს და განაახლებს players.json-ს
  if (
    request.method === "DELETE" &&
    parsedUrl.pathname.startsWith("/players/")
  ) {
    const id = Number(parsedUrl.pathname.split("/")[2]);

    let players = JSON.parse(await fs.readFile("players.json", "utf8"));

    players = players.filter((player) => player.id !== id);

    await fs.writeFile("players.json", JSON.stringify(players, null, 2));

    return response.end("Player deleted");
  }
});

sv.listen(4000, () => {
  console.log("server running");
});
