/* Films. id = Google Drive file ID, img = assets/works/<img>.webp, pos = crop position, clip = short loop played on hover. */
const FILMS = [
  { title: "MDC Laboratories", cat: "Commercials", id: "1kg1t6k3D3mdgVFkxiIt9y0mdKuOT4sEJ", img: "mdc-laboratories", pos: "48% 50%" },
  { title: "MDC · Product Film", cat: "Commercials", id: "1qG7K2RUP9PTbqwUnaZxRu8tjDph2c_VA", img: "mdc-product-film", pos: "42% 50%", clip: "mdc-product-film" },
  { title: "Guest House", cat: "Commercials", id: "1xNjsbkXPpP30WMO4fFlQOq34PTBz2jXd", img: "guest-house", pos: "78% 50%" },
  { title: "Dar Zzin", cat: "Commercials", id: "1Y8jPjTynDQQkupupNttWgqUk3_k7rNry", img: "dar-zzin", clip: "dar-zzin" },
  { title: "Kasbah Tamadot", cat: "Commercials", id: "1pV4bDJizJLzB5I1ofvAxsm88LosFS0GZ", img: "kasbah-tamadot", pos: "72% 50%", clip: "kasbah-tamadot" },
  { title: "PIXPLAT", cat: "Motion", id: "181UhY1CEVKePIMLaJqXnKaRfg7iTfjQZ", img: "pixplat", pos: "38% 50%" },
  { title: "inwi", cat: "Motion", id: "1KEFWNOYSPdu-PTuSgtV4uVIgRFuWBfnc", img: "inwi", pos: "48% 50%" },
  { title: "IKEA", cat: "Motion", id: "1yJaVQw5bBPS9XipeNNQLgRrjFOVPAhAc", img: "ikea", clip: "ikea" },
  { title: "Estheplus", cat: "Ads", id: "18gUJ4F5ZDouAe6AM6YuhgMGQmGeVMZhF", img: "estheplus", pos: "50% 38%" },
  { title: "Estheplus · Spot 09", cat: "Ads", id: "1CcF2OmiKqK48rlpmRAYilox3gjBCKHSm", img: "estheplus-spot-09", pos: "50% 43%" },
  { title: "Estheplus · Spot 10", cat: "Ads", id: "1WLtsxKwI9MBffvAgA8-dD5KcVeh-V_vj", img: "estheplus-spot-10", pos: "50% 85%" },
  { title: "Medley 5D", cat: "Ads", id: "1fFc36J_48RBT8sBIBF_9Xx_QAfUURL--", img: "medley-5d", pos: "50% 28%" },
  { title: "Broadkast Studio", cat: "Ads", id: "1bGvnUv2YEdd7GLb5SL9p0CGoukgrl5Xy", img: "broadkast-studio", pos: "50% 10%" },
  { title: "German Language School", cat: "Ads", id: "1Y0MyVY7ea9vRSJv_EPEWnapNZmOdc1a1", img: "german-language-school", pos: "50% 22%" },
  { title: "Kingdom of Colors", cat: "Documentary", id: "1_bcVyXd49zEP83mUsvDT_be6FTD6QnA7", img: "kingdom-of-colors-trailer", pos: "32% 50%", clip: "kingdom-of-colors-trailer" },
  { title: "The Second Chance", cat: "Documentary", id: "1d8IBO0QmX6jCapyeESxL-SgGzFDXXiwb", img: "the-second-chance-trailer", pos: "36% 50%" },
  { title: "Women Behind the Rocks", cat: "Documentary", id: "1JH4RDMWgWfV7uzMK3zhrXPeaiiKAYEou", img: "women-behind-the-rocks-trailer", pos: "68% 50%" },
  { title: "KHAYLI.ma", cat: "Content", id: "15rx0eOgfFVUiIfKwaCYCVizflqnk3IYn", img: "khayli-ma", pos: "50% 34%" },
  { title: "Khadma f Sport", cat: "Content", id: "1gxbKmc7bTLb3aiTOo3zPt9HDE0Ip6kCM", img: "khadma-f-sport", pos: "50% 14%" },
  { title: "Michaoui", cat: "Content", id: "1z_DXzqlUBqmCR1n5K_3GNx1jgEFIv11z", img: "michaoui", pos: "50% 43%" },
  { title: "Dr Asmae", cat: "Content", id: "1YUGPDvPLQ5KYKoI2ovCPrzEJlkryjJN5", img: "dr-asmae", pos: "50% 24%" },
  { title: "Paris", cat: "Football", id: "1Icq4XCqagntGPPBEsAu6MLDMB-799FA_", img: "paris", pos: "50% 50%" },
  { title: "Antonio Pintus", cat: "Football", id: "1l3QQDBFJvViJII0yr8SaCdGpy92Mp6BP", img: "antonio-pintus", pos: "50% 13%" },
  { title: "The Artist", cat: "Football", id: "1Y5jotxShUlGZrhhJwSGDFREZioMDrAOo", img: "the-artist", pos: "50% 30%" }
];
/* The six films on the home page, by title. */
const PICKS = ["MDC · Product Film", "Dar Zzin", "Kingdom of Colors", "Kasbah Tamadot", "inwi", "MDC Laboratories"];
const SHOWREEL = { title: "Showreel", id: "1KDkW8a3BbdMeAGb6tG7xRFjYjEd03oJZ", img: "showreel" };
