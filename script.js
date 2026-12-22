'use strict';

const $ = id => document.getElementById(id);

const UCAPAN_365 = [
  "Terima kasih atas waktu yang kamu luangkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas waktu yang kamu luangkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas waktu yang kamu luangkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas waktu yang kamu luangkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas waktu yang kamu luangkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas waktu yang kamu luangkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas waktu yang kamu luangkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas waktu yang kamu luangkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas perhatian kecil yang kamu berikan hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas perhatian kecil yang kamu berikan dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas perhatian kecil yang kamu berikan meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas perhatian kecil yang kamu berikan tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas perhatian kecil yang kamu berikan di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas perhatian kecil yang kamu berikan dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas perhatian kecil yang kamu berikan bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas perhatian kecil yang kamu berikan yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas keberanianmu untuk bercerita hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas keberanianmu untuk bercerita dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas keberanianmu untuk bercerita meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas keberanianmu untuk bercerita tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas keberanianmu untuk bercerita di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas keberanianmu untuk bercerita dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas keberanianmu untuk bercerita bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas keberanianmu untuk bercerita yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas kesediaanmu untuk mendengarkan hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas kesediaanmu untuk mendengarkan dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kesediaanmu untuk mendengarkan meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas kesediaanmu untuk mendengarkan tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas kesediaanmu untuk mendengarkan di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas kesediaanmu untuk mendengarkan dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas kesediaanmu untuk mendengarkan bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kesediaanmu untuk mendengarkan yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas ketulusan yang kamu bawa hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas ketulusan yang kamu bawa dengan caramu sendiri. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas ketulusan yang kamu bawa meski mungkin terasa sederhana. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas ketulusan yang kamu bawa tanpa perlu banyak kata. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas ketulusan yang kamu bawa di tengah kesibukanmu. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas ketulusan yang kamu bawa dengan hati yang lapang. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas ketulusan yang kamu bawa bahkan saat tak ada yang meminta. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas ketulusan yang kamu bawa yang mungkin tidak selalu terlihat. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas usaha yang tetap kamu lanjutkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas cara kamu menghargai hal-hal sederhana yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kesempatan untuk saling berbagi hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas kesempatan untuk saling berbagi dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas kesempatan untuk saling berbagi meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas kesempatan untuk saling berbagi tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas kesempatan untuk saling berbagi di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kesempatan untuk saling berbagi dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas kesempatan untuk saling berbagi bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas kesempatan untuk saling berbagi yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas kehadiranmu di ruang kecil ini hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas kehadiranmu di ruang kecil ini dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kehadiranmu di ruang kecil ini meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas kehadiranmu di ruang kecil ini tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Terima kasih atas kehadiranmu di ruang kecil ini di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Terima kasih atas kehadiranmu di ruang kecil ini dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Terima kasih atas kehadiranmu di ruang kecil ini bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Terima kasih atas kehadiranmu di ruang kecil ini yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Terima kasih atas energi baik yang kamu sebarkan hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi waktu yang kamu luangkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi perhatian kecil yang kamu berikan yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi keberanianmu untuk bercerita yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kesediaanmu untuk mendengarkan yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa dengan caramu sendiri. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa meski mungkin terasa sederhana. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa tanpa perlu banyak kata. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa di tengah kesibukanmu. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa dengan hati yang lapang. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa bahkan saat tak ada yang meminta. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi ketulusan yang kamu bawa yang mungkin tidak selalu terlihat. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi usaha yang tetap kamu lanjutkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi cara kamu menghargai hal-hal sederhana yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi kesempatan untuk saling berbagi yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Hari ini aku ingin mengapresiasi kehadiranmu di ruang kecil ini yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Hari ini aku ingin mengapresiasi energi baik yang kamu sebarkan hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk waktu yang kamu luangkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk perhatian kecil yang kamu berikan yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk keberanianmu untuk bercerita yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesediaanmu untuk mendengarkan yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa dengan caramu sendiri. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa meski mungkin terasa sederhana. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa tanpa perlu banyak kata. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa di tengah kesibukanmu. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa dengan hati yang lapang. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa bahkan saat tak ada yang meminta. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk ketulusan yang kamu bawa yang mungkin tidak selalu terlihat. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan hari ini. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan dengan caramu sendiri. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan meski mungkin terasa sederhana. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan tanpa perlu banyak kata. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan di tengah kesibukanmu. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan dengan hati yang lapang. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan bahkan saat tak ada yang meminta. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk usaha yang tetap kamu lanjutkan yang mungkin tidak selalu terlihat. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana hari ini. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana dengan caramu sendiri. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana meski mungkin terasa sederhana. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana tanpa perlu banyak kata. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana di tengah kesibukanmu. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana dengan hati yang lapang. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana bahkan saat tak ada yang meminta. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk cara kamu menghargai hal-hal sederhana yang mungkin tidak selalu terlihat. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi hari ini. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi dengan caramu sendiri. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi meski mungkin terasa sederhana. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi tanpa perlu banyak kata. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi di tengah kesibukanmu. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi dengan hati yang lapang. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi bahkan saat tak ada yang meminta. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kesempatan untuk saling berbagi yang mungkin tidak selalu terlihat. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini hari ini. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini dengan caramu sendiri. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini meski mungkin terasa sederhana. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini tanpa perlu banyak kata. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini di tengah kesibukanmu. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini dengan hati yang lapang. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini bahkan saat tak ada yang meminta. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk kehadiranmu di ruang kecil ini yang mungkin tidak selalu terlihat. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Satu catatan kecil untuk hari ini: terima kasih untuk energi baik yang kamu sebarkan hari ini. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan hari ini. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan dengan caramu sendiri. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan meski mungkin terasa sederhana. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan tanpa perlu banyak kata. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan di tengah kesibukanmu. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan dengan hati yang lapang. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan bahkan saat tak ada yang meminta. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena waktu yang kamu luangkan yang mungkin tidak selalu terlihat. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan hari ini. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan dengan caramu sendiri. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan meski mungkin terasa sederhana. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan tanpa perlu banyak kata. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan di tengah kesibukanmu. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan dengan hati yang lapang. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan bahkan saat tak ada yang meminta. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena perhatian kecil yang kamu berikan yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita hari ini. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita dengan caramu sendiri. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita meski mungkin terasa sederhana. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita tanpa perlu banyak kata. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita di tengah kesibukanmu. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita dengan hati yang lapang. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita bahkan saat tak ada yang meminta. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena keberanianmu untuk bercerita yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan hari ini. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan dengan caramu sendiri. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan meski mungkin terasa sederhana. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan tanpa perlu banyak kata. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan di tengah kesibukanmu. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan dengan hati yang lapang. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan bahkan saat tak ada yang meminta. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kesediaanmu untuk mendengarkan yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa hari ini. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa dengan caramu sendiri. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa meski mungkin terasa sederhana. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa tanpa perlu banyak kata. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa di tengah kesibukanmu. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa dengan hati yang lapang. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa bahkan saat tak ada yang meminta. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena ketulusan yang kamu bawa yang mungkin tidak selalu terlihat. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan hari ini. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan dengan caramu sendiri. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan meski mungkin terasa sederhana. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan tanpa perlu banyak kata. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan di tengah kesibukanmu. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan dengan hati yang lapang. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan bahkan saat tak ada yang meminta. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena usaha yang tetap kamu lanjutkan yang mungkin tidak selalu terlihat. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana hari ini. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana dengan caramu sendiri. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana meski mungkin terasa sederhana. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana tanpa perlu banyak kata. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana di tengah kesibukanmu. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana dengan hati yang lapang. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana bahkan saat tak ada yang meminta. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena cara kamu menghargai hal-hal sederhana yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi hari ini. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi dengan caramu sendiri. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi meski mungkin terasa sederhana. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi tanpa perlu banyak kata. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi di tengah kesibukanmu. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi dengan hati yang lapang. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi bahkan saat tak ada yang meminta. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena kesempatan untuk saling berbagi yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini hari ini. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini dengan caramu sendiri. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini meski mungkin terasa sederhana. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini tanpa perlu banyak kata. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini di tengah kesibukanmu. Terima kasih, ya. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini dengan hati yang lapang. Terima kasih, ya. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini bahkan saat tak ada yang meminta. Terima kasih, ya. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Ruang ini terasa lebih berarti karena kehadiranmu di ruang kecil ini yang mungkin tidak selalu terlihat. Terima kasih, ya. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Ruang ini terasa lebih berarti karena energi baik yang kamu sebarkan hari ini. Terima kasih, ya. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh waktu yang kamu luangkan hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh waktu yang kamu luangkan dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh waktu yang kamu luangkan meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh waktu yang kamu luangkan tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh waktu yang kamu luangkan di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh waktu yang kamu luangkan dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh waktu yang kamu luangkan bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh waktu yang kamu luangkan yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh perhatian kecil yang kamu berikan yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh keberanianmu untuk bercerita hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh keberanianmu untuk bercerita dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh keberanianmu untuk bercerita meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh keberanianmu untuk bercerita tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh keberanianmu untuk bercerita di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh keberanianmu untuk bercerita dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh keberanianmu untuk bercerita bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh keberanianmu untuk bercerita yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kesediaanmu untuk mendengarkan yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh ketulusan yang kamu bawa hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh ketulusan yang kamu bawa dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh ketulusan yang kamu bawa meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh ketulusan yang kamu bawa tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh ketulusan yang kamu bawa di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh ketulusan yang kamu bawa dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh ketulusan yang kamu bawa bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh ketulusan yang kamu bawa yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh usaha yang tetap kamu lanjutkan yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh cara kamu menghargai hal-hal sederhana yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kesempatan untuk saling berbagi hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh kesempatan untuk saling berbagi dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh kesempatan untuk saling berbagi meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh kesempatan untuk saling berbagi tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh kesempatan untuk saling berbagi di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kesempatan untuk saling berbagi dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh kesempatan untuk saling berbagi bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh kesempatan untuk saling berbagi yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini dengan caramu sendiri; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini meski mungkin terasa sederhana; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini tanpa perlu banyak kata; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini di tengah kesibukanmu; hal itu layak dihargai. Terima kasih sudah hadir. Semoga langkahmu berikutnya terasa lebih ringan dan penuh harapan.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini dengan hati yang lapang; hal itu layak dihargai. Terima kasih sudah hadir. Ingat, hal sederhana yang kamu lakukan tetap punya arti.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini bahkan saat tak ada yang meminta; hal itu layak dihargai. Terima kasih sudah hadir. Semoga kebaikan yang kamu bagikan kembali kepadamu dalam bentuk yang indah.",
  "Jangan anggap remeh kehadiranmu di ruang kecil ini yang mungkin tidak selalu terlihat; hal itu layak dihargai. Terima kasih sudah hadir. Semoga ada hal kecil yang membuatmu tersenyum sebelum hari ini selesai.",
  "Jangan anggap remeh energi baik yang kamu sebarkan hari ini; hal itu layak dihargai. Terima kasih sudah hadir. Kamu juga pantas menerima kelembutan yang sering kamu berikan kepada orang lain."
];


/* ===== UCAPAN TERIMA KASIH HARIAN: 365 PESAN UNIK =====
   Mengikuti tanggal lokal perangkat. Siklus kembali ke Hari 001 setiap 1 Januari.
   Pada tahun kabisat, 29 Februari memakai pesan Hari 059 agar 1 Maret tetap Hari 060. */
function hariDalamSiklus(tanggal = new Date()) {
  const awal = new Date(tanggal.getFullYear(), 0, 1);
  const sekarang = new Date(tanggal.getFullYear(), tanggal.getMonth(), tanggal.getDate());
  let nomor = Math.floor((sekarang - awal) / 86400000) + 1;
  const kabisat = new Date(tanggal.getFullYear(), 1, 29).getMonth() === 1;
  if (kabisat && tanggal.getMonth() > 1) nomor -= 1;
  return Math.max(1, Math.min(365, nomor));
}

function tampilkanUcapanHarian() {
  const nomor = hariDalamSiklus();
  const ucapan = UCAPAN_365[nomor - 1];
  $('hariUcapan').textContent = `HARI ${String(nomor).padStart(3, '0')} / 365 🎀`;
  $('judulUcapan').textContent = [
    'Terima kasih sudah mampir hari ini 🤍',
    'Ada hal baik yang ingin kusampaikan 🌷',
    'Satu ucapan hangat untukmu 💌',
    'Terima kasih untuk hari ini, ya ✨',
    'Sebelum pergi, baca ini dulu 🧸'
  ][(nomor - 1) % 5];
  $('isiUcapan').textContent = ucapan;
  $('pengingatUcapan').textContent = [
    'Jangan lupa menyayangi dirimu sendiri hari ini, ya 🌸',
    'Semoga kamu makan teratur, cukup minum, dan beristirahat 🤍',
    'Pelan-pelan saja. Kamu tidak harus menyelesaikan semuanya hari ini 🎀',
    'Semoga ada satu alasan kecil untuk tersenyum hari ini 🌷',
    'Terima kasih sudah bertahan sampai di titik ini. Jaga dirimu, ya 🧸'
  ][(nomor - 1) % 5];
}
tampilkanUcapanHarian();

const acak = (a, b) => a + Math.random() * (b - a);

/* Dekorasi */
function tambah(kelas, isi, gaya) {
  const el = document.createElement('span');
  el.className = kelas;
  el.textContent = isi;
  Object.assign(el.style, gaya);
  $('dekor').appendChild(el);
}
[6,  28, 74, 90].forEach((atas, i) =>
  tambah('awan', '', {top: atas + '%', animationDuration: 35 + i * 9 + 's', animationDelay: -i * 13 + 's', transform: `scale(${acak(.6, 1.1)})`})
);
const benda = ['🌸', '🎀', '🌷', '✿', '🤍', '🧸'];
for (let i = 0; i < 18; i++) {
  tambah('jatuh', benda[i % benda.length], {
    left: acak(0, 96) + '%', fontSize: acak(14, 26) + 'px',
    animationDuration: acak(9, 18) + 's', animationDelay: -acak(0, 18) + 's'
  });
}
for (let i = 0; i < 28; i++) {
  tambah('kilau', '✦', {left: acak(0, 98) + '%', top: acak(0, 98) + '%', fontSize: acak(8, 18) + 'px', animationDelay: -acak(0, 3) + 's'});
}

function hujanHati(x, y, jumlah) {
  for (let i = 0; i < jumlah; i++) {
    const h = document.createElement('span');
    h.className = 'hati';
    h.textContent = ['💗', '🎀', '✨', '🌸'][i % 4];
    h.style.left = x + 'px';
    h.style.top = y + 'px';
    h.style.setProperty('--x', acak(-140, 140) + 'px');
    h.style.setProperty('--y', acak(-200, 60) + 'px');
    h.style.setProperty('--r', acak(-90, 90) + 'deg');
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1500);
  }
}
document.addEventListener('click', e => {
  if (!e.target.closest('textarea, button')) return;
  if (e.target.closest('textarea')) return;
  hujanHati(e.clientX, e.clientY, 4);
});
document.querySelectorAll('.beruang').forEach(b => b.addEventListener('click', () => {
  b.classList.remove('lompat');
  void b.getBoundingClientRect();
  b.classList.add('lompat');
}));

/* ===== GANTI LAGU DI SINI =====
   Taruh file lagu (mp3) di folder yang sama dengan index.html,
   lalu sesuaikan nama filenya di bawah. Huruf besar/kecil harus sama.
   Kalau filenya tidak ada, otomatis pakai music box bawaan. */
const FILE_LAGU = 'bila.mp3';
const VOLUME = 0.5; // 0 sampai 1

const audio = new Audio();
let adaFile = true;
audio.addEventListener('error', () => {
  adaFile = false;
  if (nyala) setLagu(true); // pindah ke music box
});
audio.loop = true;
audio.volume = VOLUME;
audio.preload = 'auto';
audio.src = FILE_LAGU;

/* Cadangan: music box dibuat oleh Web Audio API. */
const melodi = [76,79,84,83,79,0,81,84,88,86,84,0,77,81,84,83,81,79,79,83,86,84,0,0];
const bass = [60,57,65,55];
let ctx = null, timer = null, posisi = 0, waktu = 0, nyala = false;

function nada(midi, mulai, lama, keras) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
  gain.gain.setValueAtTime(0.0001, mulai);
  gain.gain.linearRampToValueAtTime(keras, mulai + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, mulai + lama);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(mulai);
  oscillator.stop(mulai + lama + 0.02);
}
function jadwal() {
  while (waktu < ctx.currentTime + 0.3) {
    const m = melodi[posisi];
    if (m) nada(m, waktu, 1.1, 0.10);
    if (posisi % 6 === 0) nada(bass[Math.floor(posisi / 6) % bass.length], waktu, 1.8, 0.045);
    waktu += 0.4;
    posisi = (posisi + 1) % melodi.length;
  }
}
async function putarMusicBox() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error('Browser ini belum mendukung Web Audio.');
  if (!ctx) ctx = new AudioContextClass();
  await ctx.resume();
  if (!nyala) return ctx.suspend();
  if (!timer) {
    waktu = ctx.currentTime + 0.1;
    jadwal();
    timer = setInterval(jadwal, 100);
  }
}
function tampilkanTombol() {
  const tombol = $('musik');
  tombol.classList.toggle('main', nyala);
  tombol.textContent = nyala ? '♫' : '♪';
  tombol.setAttribute('aria-pressed', String(nyala));
}
async function setLagu(on) {
  nyala = on;
  tampilkanTombol();
  if (!on) {
    audio.pause();
    if (ctx && ctx.state !== 'closed') await ctx.suspend();
    return;
  }
  try {
    if (adaFile) {
      try {
        await audio.play();
        return;
      } catch (error) {
        if (!nyala) return; // dimatikan saat masih memuat
        if (error.name === 'NotAllowedError') throw error;
        adaFile = false;
      }
    }
    await putarMusicBox();
  } catch (error) {
    nyala = false;
    tampilkanTombol();
    $('status').textContent = 'Musik belum bisa diputar di browser ini.';
  }
}
$('musik').addEventListener('click', () => setLagu(!nyala));

/* Navigasi halaman */
function tampil(id) {
  document.querySelectorAll('.blok').forEach(b => b.classList.toggle('aktif', b.id === id));
  window.scrollTo({top: 0, behavior: 'smooth'});
}
$('buka').addEventListener('click', () => {
  setLagu(true);
  tampil('blok2');
});
$('lagi').addEventListener('click', () => tampil('blok2'));
$('kembali').addEventListener('click', () => tampil('blok1'));
$('bukaRiwayat').addEventListener('click', () => {
  tampil('blok4');
  muatRiwayat();
});
$('kembaliRiwayat').addEventListener('click', () => tampil('blok1'));
$('pesan').addEventListener('input', e => $('angka').textContent = e.target.value.length);

/* ===== RIWAYAT PUBLIK BERSAMA =====
   Semua pengunjung melihat daftar yang sama. Isi URL dan anon key dari Supabase.
   Jangan pernah menaruh service_role key di file frontend. */
const SUPABASE_URL = 'https://qvbdzveckleuvjbstuvj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_CTh31uzMVf_MUaGC8QgIMg_2h-rBdCn';
const WEB3FORMS_ACCESS_KEY = '6c0bc4d6-8f9b-45b6-860e-1b7c8aaafb44';

const supabaseSiap = window.supabase &&
  SUPABASE_URL.startsWith('https://') && !SUPABASE_URL.includes('YOUR-PROJECT') &&
  SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE');
const db = supabaseSiap ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  }[char]));
}
function formatTanggal(value) {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false
  }).format(new Date(value));
}
function renderRiwayat(pesan) {
  const daftar = $('daftarRiwayat');
  if (!pesan || pesan.length === 0) {
    daftar.innerHTML = '<div class="history-empty">Belum ada cerita di sini. Jadilah yang pertama meninggalkan pesan. 🌷</div>';
    return;
  }
  daftar.innerHTML = pesan.map((item, index) => `
    <article class="history-item">
      <div class="history-item-top">
        <span class="history-number">CERITA #${String(pesan.length - index).padStart(3, '0')}</span>
        <span class="history-check">♡ tersimpan</span>
      </div>
      <time>${escapeHTML(formatTanggal(item.created_at))}</time>
      <p>${escapeHTML(item.message).replace(/\n/g, '<br>')}</p>
    </article>`).join('');
}
let sedangMemuatRiwayat = false;
async function muatRiwayat({silent = false} = {}) {
  if (!db) {
    $('statusRiwayat').textContent = 'Riwayat belum aktif. Pembuat website perlu mengatur Supabase terlebih dahulu.';
    $('daftarRiwayat').innerHTML = '';
    return;
  }
  if (sedangMemuatRiwayat) return;
  sedangMemuatRiwayat = true;
  if (!silent) $('statusRiwayat').textContent = 'Mengambil cerita terbaru... 💌';
  try {
    const { data, error } = await db.rpc('publik_ambil_pesan');
    if (error) throw error;
    renderRiwayat(data || []);
    $('statusRiwayat').textContent = `${(data || []).length} pesan dibagikan bersama 💗`;
  } catch (error) {
    console.error('Gagal memuat riwayat publik:', error);
    if (!silent) $('statusRiwayat').textContent = 'Riwayat belum bisa dimuat. Periksa pengaturan Supabase atau coba lagi.';
  } finally {
    sedangMemuatRiwayat = false;
  }
}
$('refreshRiwayat').addEventListener('click', () => muatRiwayat());

// Kirim email melalui Web3Forms dan simpan salinan pesan ke database publik.
$('form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const tombol = $('kirim');
  const status = $('status');
  const pesan = $('pesan').value.trim();
  if (!pesan) {
    status.textContent = 'Pesannya masih kosong nih 🥺';
    return;
  }
  if (!$('setujuPublik').checked) {
    status.textContent = 'Centang persetujuan dulu ya, karena pesan akan terlihat oleh semua pengunjung.';
    return;
  }
  if (!db) {
    status.textContent = 'Database publik belum diatur. Minta pembuat website mengisi konfigurasi Supabase dulu ya.';
    return;
  }
  tombol.disabled = true;
  tombol.textContent = 'Mengirim... 💌';
  status.textContent = 'Sedang mengirim dan menyimpan ceritamu...';
  try {
    // Simpan ke database bersama lebih dahulu agar tidak ada email sukses tanpa riwayat.
    const { error: dbError } = await db.rpc('publik_simpan_pesan', { p_pesan: pesan });
    if (dbError) throw dbError;

    const payload = new FormData(form);
    payload.set('access_key', WEB3FORMS_ACCESS_KEY);
    payload.set('subject', 'Ada pesan baru dari Ruang Cerita 🎀');
    payload.set('from_name', 'Pengunjung anonim');
    payload.set('message', pesan);
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', body: payload, headers: {Accept: 'application/json'}
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      // Pesan tetap tersimpan secara publik walau email gagal.
      throw new Error('PESAN_TERSIMPAN_EMAIL_GAGAL');
    }

    form.reset();
    $('angka').textContent = '0';
    status.textContent = 'Pesan berhasil dikirim dan masuk ke riwayat bersama. Terima kasih sudah berbagi 💗';
    tampil('blok3');
    await muatRiwayat();
    hujanHati(window.innerWidth / 2, window.innerHeight / 2, 24);
  } catch (error) {
    console.error('Gagal mengirim pesan:', error);
    if (error.message === 'PESAN_TERSIMPAN_EMAIL_GAGAL') {
      status.textContent = 'Pesan sudah masuk ke riwayat publik, tetapi email notifikasi gagal dikirim.';
      form.reset();
      $('angka').textContent = '0';
      tampil('blok3');
      await muatRiwayat();
    } else {
      status.textContent = 'Pesan belum berhasil disimpan. Coba lagi sebentar yaa.';
    }
  } finally {
    tombol.disabled = false;
    tombol.textContent = 'Kirim pesan 💗';
  }
});

// Ambil daftar awal, lalu cek pembaruan berkala agar pesan pengunjung lain ikut terlihat.
muatRiwayat();
setInterval(() => muatRiwayat({silent: true}), 8000);
