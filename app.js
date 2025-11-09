// Membuat Object Dengan Factory Function
// function convertColor(r, g, b) { // tentukan valuenya dari func convertColor dengan const color = convertColor(10,20,30)
// 	const color = {}; // object color

// 	color.r = r; // (property) jika dicallback dengan color.r maka hasilnya = 10
// 	color.g = g; // (property) jika dicallback dengan color.g maka hasilnya = 20
// 	color.b = b; // (property) jika dicallback dengan color.b maka hasilnya = 30

// 	color.rgb = function () { // function convert rgb
// 		const { r, g, b } = this; // fungsi destruct untuk mengeluarkan nilai atau value dari r, g ,b
// 		return `rgb(${r}, ${g}, ${b})`; // cetak hasil function convert rgb dengan rgb (10,20,30)
// 	};

// 	color.hex = function () { // function convert.hex()
// 		const { r, g, b } = this; // fungsi destruct untuk mengeluarkan nilai atau value dari r, g ,b
// 		return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); // hasil '#0a141e'
// 	};

// 	return color;
// }; 
// intinya dapat membuat objectnya (convertColor dengan nilai yang ditentukan) 1 kali saja, selanjutnya tinggal diolah datanya sesuai dengan function/method yang dibutuhkan

// Membuat Object Dengan Constructor Function
// function Color(r, g, b) {
// 	this.r = r;
// 	this.g = g;
// 	this.b = b;
// }; 

// Color.prototype.rgb = function () {
// 	const { r, g, b } = this;
// 	return `rgb(${r}, ${g}, ${b})`;
// };

// Color.prototype.hex = function () {
// 	const { r, g, b } = this;
// 	return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
// };

// Color.prototype.rgba = function (a = 1.0) {
// 	const { r, g, b } = this;
// 	return `rgba(${r}, ${g}, ${b}, ${a})`;
// };

// object dengan class
// class Color {
// 	constructor(r, g, b, name) {
// 		this.r = r;
// 		this.g = g;
// 		this.b = b;
// 		this.name = name;
// 		this.calcHSL();
// 	}

// 	innerRGB() {
// 		const { r, g, b } = this;
// 		return `${r}, ${g}, ${b}`;
// 	}

// 	colorName() {
// 		console.log('The color name is ' + this.name);
// 	}

// 	rgb() {
// 		return `rgb(${this.innerRGB()})`;
// 	}

// 	rgba(a = 1.0) {
// 		return `rgba(${this.innerRGB()}, ${a})`;
// 	}

// 	hex() {
// 		const { r, g, b } = this;
// 		return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
// 	}

// 	hsl() { // method untuk menampilkan format si property hsl-nya
// 		const { h, s, l } = this;
// 		return `hsl(${h}, ${s}%, ${l}%)`;
// 	}

// 	fulllySaturated() { // method untuk merubah warnanya menjadi full saturasi / tebal
// 		const { h, l } = this;
// 		return `hsl(${h},100%, ${l}%)`;
// 	}

// 	opposite() { // method untuk merubah warnanya menjadi kebalikan dari full saturasi
// 		const { h, s, l } = this;
// 		const newHue = (h + 180) % 360;
// 		return `hsl(${newHue},${s}%, ${l}%)`;
// 	}

// 	calcHSL() {
// 		let { r, g, b } = this;
// 		// Make r, g, and b fractions of 1
// 		r /= 255;
// 		g /= 255;
// 		b /= 255;

// 		// Find greatest and smallest channel values
// 		let cmin = Math.min(r, g, b),
// 			cmax = Math.max(r, g, b),
// 			delta = cmax - cmin,
// 			h = 0,
// 			s = 0,
// 			l = 0;
// 		if (delta == 0) h = 0;
// 		else if (cmax == r)
// 			// Red is max
// 			h = ((g - b) / delta) % 6;
// 		else if (cmax == g)
// 			// Green is max
// 			h = (b - r) / delta + 2;
// 		// Blue is max
// 		else h = (r - g) / delta + 4;

// 		h = Math.round(h * 60);

// 		// Make negative hues positive behind 360°
// 		if (h < 0) h += 360;
// 		// Calculate lightness
// 		l = (cmax + cmin) / 2;

// 		// Calculate saturation
// 		s = delta == 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

// 		// Multiply l and s by 100
// 		s = +(s * 100).toFixed(1);
// 		l = +(l * 100).toFixed(1);
// 		this.h = h;
// 		this.s = s;
// 		this.l = l;
// 	}
// }

// const skyColor = new Color(185, 243, 252, 'Sky');

class Peliharaan { // parent class/object
	constructor(name, age) {
		console.log('parent executed');
		this.name = name;
		this.age = age;
	}
	makan() {
		return `${this.name} lagi makan`;
	}
}

class Kucing extends Peliharaan { // child class/object
	constructor(name, age, lives) {
		console.log('child executed');
		super(name, age);
		this.lives = lives;
	}
	meong() {
		return 'Meeonng!';
	}
}

class Anjing extends Peliharaan { // child class/object
	gongong() {
		return 'guk guk!!';
	}
}

