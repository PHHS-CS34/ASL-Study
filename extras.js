// use with if statement to do stuff only to the index.html
const isIndex = document.body.id === "homeBody";
const pageStyle = document.querySelector(':root').style;

const today = new Date();

// Function Toggling

// Skew
// April 1st, secret button
dateFunction(skew, new Date(2026, 3, 1));

// America
// July 4, Memorial Day (Last Monday in May), Veterans Day (Nov 11), Presidents' Day (3rd monday in february), Sep 11, Labor Day
const memorialDay = dayOfWeekOfMonth(5,1,1);
memorialDay.setDate(memorialDay.getDate()-7);
dateFunction(america, [
	new Date(2026,6,4),
	memorialDay,
	new Date(2026, 10, 11),
	dayOfWeekOfMonth(1, 1, 3),
	new Date(2026, 8, 11),
	dayOfWeekOfMonth(8,1,1)
]);

// Christmas
// Dec 1, 3rd friday of december to dec. 26
dateFunction(christmas, [
	new Date(2026, 11, 1),
	dateRange(
		dayOfWeekOfMonth(11, 5, 3),
		new Date(2026,11,26)
	)
]);

// Thanksgiving
// 1st monday of november, 3rd friday (last friday before Thanksgiving), Thanksgiving (Fourth thursday), day before
dateFunction(thanksgiving, [

]);

// Halloween
// 1st monday of october, last Friday of October, 30, 31
const lastFridayOctober = dayOfWeekOfMonth(10, 5, 1);
lastFridayOctober.setDate(lastFridayOctober.getDate() - 7);
dateFunction(halloweenTheme, [
	dayOfWeekOfMonth(9, 1, 1),
	lastFridayOctober,
	new Date(2026, 9, 30),
	new Date(2026, 9, 31)
]);

// Hanukkah
// Dates

// Dude Background
// RNG

// Dude Jumpscare
// RNG

// Goat
// Dates, RNG

// Medina Theme
// June (Birthday Month), RNG
dateFunction(medinaPurple, dateRange(new Date(2026, 5, 1), new Date(2026, 5, 30)));
rngFunction(medinaPurple, 100);

// Old Home Picture
// Date, RNG

// Function Declarations

// Skew
function skew() {
	let allElements = document.querySelectorAll("body *");
	if (isIndex) allElements = document.querySelectorAll("main *");

	for (const el of allElements) {
		const randomValue = (Math.random()-0.5)*2*2;
		el.style.rotate = `${randomValue}deg`;
	}
}
// occurs on load to either index or flashcards, page
if (Number(sessionStorage.getItem("skew")) >= 1){
	skew();
}
// increments the skew variable
function incrementSkew(){
	if (sessionStorage.getItem("skew")){
		sessionStorage.setItem("skew",Number(sessionStorage.getItem("skew"))+1);
	}
	else {
		sessionStorage.setItem("skew", 0);
	}

	if (Number(sessionStorage.getItem("skew")) === 1) skew();
}

// Dude
function myDudeBackground(){
	let body = document.body;
	body.style.backgroundImage = "url(media/dudeTile.png)";
	body.style.backgroundRepeat = "repeat";
	body.style.backgroundSize = "200px";
	body.style.animation = "moveBackground 10s linear infinite";

	const tint = document.createElement("div");
	tint.id = "tintColor";
	tint.style.zIndex = "-1";
	tint.style.backgroundColor = "var(--color-background1)";
	tint.style.position = "fixed";

	document.body.style.isolation = "isolate";
	document.body.prepend(tint);

	if (document.body.id === "homeBody"){
		document.getElementById("upToTwentyUnits").style.borderBottom = "0.4rem solid var(--color-background4)";
		let units17_24 = document.getElementById("upToThirtyUnits");
		units17_24.id = "upToTwentyUnits";

		let dudeUnitContainer = document.createElement("div");
		dudeUnitContainer.id = "upToThirtyUnits";
		dudeUnitContainer.className = "roundedLargeElement divButtons";

		let dudeButton = document.createElement("button");
		dudeButton.className = "unitButton buttons";
		dudeButton.title = "dude";
		dudeButton.id = "dudedude";
		dudeButton.style.width = "6rem";
		dudeButton.style.height = "6rem";
		dudeButton.dataset.uniton = "true";
		dudeButton.onclick = function() {decideColorOfButton("dudedude");};

		let imageTinter = document.createElement("div");
		imageTinter.id = "imageTinter";

		let dudeButtonImg = document.createElement("img");
		dudeButtonImg.className = "unitText";
		dudeButtonImg.src = "media/dude.png";
		dudeButtonImg.style.maxWidth = "100%";

		const tint = document.createElement("div");
		tint.id = "tintColor";
		tint.style.backgroundColor = "var(--color-background3)";

		imageTinter.appendChild(dudeButtonImg);
		imageTinter.appendChild(tint);

		dudeButton.appendChild(imageTinter);
		dudeUnitContainer.appendChild(dudeButton);

		units17_24.after(dudeUnitContainer);
	}
}

// America
function america() {
	pageStyle.setProperty('--color-darkText', '#000000');
	pageStyle.setProperty('--color-lightText', '#ede6e6');

	pageStyle.setProperty('--color-background1', '#0A3161');
	pageStyle.setProperty('--color-background2', '#0d76bd');
	pageStyle.setProperty('--color-background3', '#B31942');
	pageStyle.setProperty('--color-background4', '#0A3161');

	pageStyle.backgroundImage = "URL(media/STARS.svg)";
	pageStyle.backgroundRepeat = "repeat";
	pageStyle.backgroundSize = "10rem";
}

// Christmas
function christmas() {
	const img = document.createElement("img");

	pageStyle.setProperty('--color-darkText', 'black');
	pageStyle.setProperty('--color-lightText', 'black');

	pageStyle.setProperty('--color-background1', '#000814');
	pageStyle.setProperty('--color-background2', '#358600');
	pageStyle.setProperty('--color-background3', '#ff002b');
	pageStyle.setProperty('--color-background4', '#a50104');

	img.src = "media/christmasLightsUpresRepeat.png";
	img.id = "christmasLights";

	document.body.appendChild(img);
}

// Thanksgiving
function thanksgiving() {}

// Halloween
function halloweenTheme() {
	pageStyle.setProperty('--color-darkText', '#ffc300');
	pageStyle.setProperty('--color-lightText', '#EDE7F6');

	pageStyle.setProperty('--color-background1', '#10002b');
	pageStyle.setProperty('--color-background2', '#606c38');
	pageStyle.setProperty('--color-background3', '#bd632f');
	pageStyle.setProperty('--color-background4', '#1b4332');
}

// Hanukkah

// Dude Background

// Dude Jumpscare

// Goat

// Medina Birthday
function medinaPurple() {
	pageStyle.setProperty('--color-darkText', '#3c096c');
	pageStyle.setProperty('--color-lightText', '#EDE7F6');

	pageStyle.setProperty('--color-background1', '#4f518c');
	pageStyle.setProperty('--color-background2', '#9683ec');
	pageStyle.setProperty('--color-background3', '#d0c9ea');
	pageStyle.setProperty('--color-background4', '#3c096c');
}

// Old Home Picture

// Utility Functions

// Runs a function with a 1-in-chance probability.
// Example: rngFunction(myEasterEgg, 10) gives a 1-in-10 chance.
function rngFunction(iFunction, chance) {
	if (Math.random() < 1/chance) {
		iFunction();
	}
}

// Runs a function if today's date matches any provided date (month and day only; year is ignored).
// Accepts a single Date object, an array of Dates, or deeply nested arrays of Dates.
// Example: dateFunction(myEasterEgg, new Date("2026-10-28"))
// Example: dateFunction(myEasterEgg, [new Date("2026-10-28"), new Date("2026-12-25")])
function dateFunction(iFunction, iDates) {
	if (Array.isArray(iDates)){
		for (const date of iDates){
			dateFunction(iFunction, date);
		}
	}
	else {
		if (iDates.getMonth() === today.getMonth() && iDates.getDate() === today.getDate()) {
			iFunction();
		}
	}
}

// Calculates the Date for the Nth occurrence of a specific weekday in a given month.
// Parameters: month (0-11, where 0 = Jan), dayOfWeek (0-6, where 0 = Sun), occurrence (1 = 1st, 2 = 2nd, etc.).
// Example: dayOfWeekOfMonth(10, 4, 4) calculates the 4th Thursday of November (Thanksgiving).
function dayOfWeekOfMonth(month, dayOfWeek, occurrence) {
	const firstOfTheMonth = new Date(today.getFullYear(), month, 1);

	firstOfTheMonth.setDate(firstOfTheMonth.getDate()+trueMod(dayOfWeek-firstOfTheMonth.getDay(), 7));
	firstOfTheMonth.setDate(firstOfTheMonth.getDate() + 7*(occurrence-1));

	return firstOfTheMonth;
}

// Calculates the true mathematical modulo, ensuring a non-negative result for negative dividends.
// Parameters: n (dividend), m (divisor).
// Example: trueMod(-1, 7) returns 6.
function trueMod(n, m) {
	return ((n % m) + m) % m;
}

// Generates an array of Date objects spanning from startTime up to (including) endDate.
// Parameters: startTime (Date), endDate (Date).
// Example: dateRange(new Date(2026, 11, 20), new Date(2026, 11, 25))
function dateRange(startTime, endDate){
	const iDate = new Date(startTime.getFullYear(), startTime.getMonth(), startTime.getDate());
	let dateList = [];
	while (iDate <= endDate){
		dateList.push(new Date(iDate));
		iDate.setDate(iDate.getDate()+1);
	}
	return dateList;
}

function scatterX(image) {
	image.style.position = "absolute";
	image.style.bottom = "0";
	image.style.zIndex = "-1";
	// image.style.transform = "translateY(-50%)";
	var scatterRandom = Math.random();
	if (scatterRandom < 0.5) {
		image.style.left = `${scatterRandom*100}%`;
	}
	else {
		scatterRandom = 1-scatterRandom;
		image.style.right = `${scatterRandom*100}%`;
	}
	document.getElementsByTagName("main")[0].appendChild(image);
}

const myImage = document.createElement('img');
myImage.src = "media/dude.png";
myImage.style.width = "100px";
myImage.style.height = "100px";
scatterX(myImage);
