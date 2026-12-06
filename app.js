const state = {
  activeTab: "lengkap",
  kantorCabang: "Kantor Cabang Baubau",
  namaPuskesmas: "Puskesmas Baubau",
  bulanPelayanan: "Oktober Tahun 2026",
  tanggalTerima: "2026-11-18",
  tanggalVerifikasi: "2026-11-25",
  kotaBa: "Baubau",
  namaKabag: "Prima Rezkiah",
  staffAdministrasiKlaim: "Yuni Sabrina Effendy",
  items: [
    { jenis: "Persalinan Normal Oleh Bidan", ajuanK: 3, ajuanB: 2400000, pcareK: 3, pcareB: 2400000, ket: "", layakK: 3, layakB: 2400000, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 0, tidakB: 0 },
    { jenis: "ANC", ajuanK: 28, ajuanB: 1680000, pcareK: 28, pcareB: 1680000, ket: "", layakK: 27, layakB: 1620000, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 1, tidakB: 60000 },
    { jenis: "ANC USG", ajuanK: 1, ajuanB: 140000, pcareK: 1, pcareB: 140000, ket: "", layakK: 1, layakB: 140000, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 0, tidakB: 0 },
    { jenis: "KB Suntik", ajuanK: 2, ajuanB: 40000, pcareK: 2, pcareB: 40000, ket: "", layakK: 1, layakB: 20000, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 1, tidakB: 20000 },
    { jenis: "KB Implant", ajuanK: 1, ajuanB: 105000, pcareK: 1, pcareB: 105000, ket: "", layakK: 1, layakB: 105000, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 0, tidakB: 0 }
  ]
};

function fmtNum(num) {
  return Number(num || 0).toLocaleString("id-ID");
}

function fmtRupiah(num) {
  return "Rp. " + fmtNum(num);
}

function fmtHariTanggal(dateStr) {
  if (!dateStr) return ".......... Tanggal ... Bulan .......... Tahun ......";
  const d = new Date(dateStr + "T00:00:00");
  const hari = new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(d);
  const tgl = d.getDate();
  const bulan = new Intl.DateTimeFormat("id-ID", { month: "long" }).format(d);
  const tahun = d.getFullYear();
  return `${hari} Tanggal ${tgl} Bulan ${bulan} Tahun ${tahun}`;
}

function fmtTanggalSingkat(dateStr) {
  if (!dateStr) return "..........";
  const d = new Date(dateStr + "T00:00:00");
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(d);
}

function renderFormPelayanan() {
  const container = document.getElementById("tabelInputPelayanan");
  container.innerHTML = "";

  state.items.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "item-pelayanan";
    div.innerHTML = `
      <div style="display:flex; gap:6px; align-items:center;">
        <input type="text" value="${item.jenis}" placeholder="Jenis Pelayanan" oninput="updateItem(${idx}, 'jenis', this.value)">
        <button type="button" onclick="hapusBaris(${idx})" style="background:#ef4444; color:#fff; border:none; padding:6px 10px; border-radius:4px; cursor:pointer;">X</button>
      </div>
      <div class="grid-status">
        <label>Ajuan Kasus<input type="number" value="${item.ajuanK}" oninput="updateItem(${idx}, 'ajuanK', this.value)"></label>
        <label>Ajuan Biaya<input type="number" value="${item.ajuanB}" oninput="updateItem(${idx}, 'ajuanB', this.value)"></label>
        <label>PCare Kasus<input type="number" value="${item.pcareK}" oninput="updateItem(${idx}, 'pcareK', this.value)"></label>
        <label>PCare Biaya<input type="number" value="${item.pcareB}" oninput="updateItem(${idx}, 'pcareB', this.value)"></label>
        <label>Layak Kasus<input type="number" value="${item.layakK}" oninput="updateItem(${idx}, 'layakK', this.value)"></label>
        <label>Layak Biaya<input type="number" value="${item.layakB}" oninput="updateItem(${idx}, 'layakB', this.value)"></label>
        <label>Pending Kasus<input type="number" value="${item.pendingK}" oninput="updateItem(${idx}, 'pendingK', this.value)"></label>
        <label>Pending Biaya<input type="number" value="${item.pendingB}" oninput="updateItem(${idx}, 'pendingB', this.value)"></label>
        <label>Dispute Kasus<input type="number" value="${item.disputeK}" oninput="updateItem(${idx}, 'disputeK', this.value)"></label>
        <label>Dispute Biaya<input type="number" value="${item.disputeB}" oninput="updateItem(${idx}, 'disputeB', this.value)"></label>
        <label>Tidak Layak Kasus<input type="number" value="${item.tidakK}" oninput="updateItem(${idx}, 'tidakK', this.value)"></label>
        <label>Tidak Layak Biaya<input type="number" value="${item.tidakB}" oninput="updateItem(${idx}, 'tidakB', this.value)"></label>
      </div>
      <label style="margin-top:6px;">Keterangan (Kelengkapan / Serah Terima)
        <input type="text" value="${item.ket}" oninput="updateItem(${idx}, 'ket', this.value)">
      </label>
    `;
    container.appendChild(div);
  });
}

window.updateItem = function(idx, field, val) {
  state.items[idx][field] = (field === "jenis" || field === "ket") ? val : Number(val || 0);
  renderDokumen();
};

window.hapusBaris = function(idx) {
  state.items.splice(idx, 1);
  renderFormPelayanan();
  renderDokumen();
};

function hitungTotal() {
  return state.items.reduce((acc, cur) => {
    acc.ajuanK += cur.ajuanK; acc.ajuanB += cur.ajuanB;
    acc.pcareK += cur.pcareK; acc.pcareB += cur.pcareB;
    acc.layakK += cur.layakK; acc.layakB += cur.layakB;
    acc.pendingK += cur.pendingK; acc.pendingB += cur.pendingB;
    acc.disputeK += cur.disputeK; acc.disputeB += cur.disputeB;
    acc.tidakK += cur.tidakK; acc.tidakB += cur.tidakB;
    return acc;
  }, {
    ajuanK: 0, ajuanB: 0, pcareK: 0, pcareB: 0,
    layakK: 0, layakB: 0, pendingK: 0, pendingB: 0,
    disputeK: 0, disputeB: 0, tidakK: 0, tidakB: 0
  });
}

function tabelPengajuanHtml(includeKet = true) {
  const total = hitungTotal();
  const rows = state.items.map((item, i) => `
    <tr>
      <td class="text-center">${i + 1}</td>
      <td>${item.jenis}</td>
      <td class="text-center">${fmtNum(item.ajuanK)}</td>
      <td class="text-right">${fmtNum(item.ajuanB)}</td>
      <td class="text-center">${fmtNum(item.pcareK)}</td>
      <td class="text-right">${fmtNum(item.pcareB)}</td>
      ${includeKet ? `<td>${item.ket || ""}</td>` : ""}
    </tr>
  `).join("");

  return `
    <table class="doc-table">
      <thead>
        <tr>
          <th rowspan="2">No</th>
          <th rowspan="2">Jenis Pelayanan</th>
          <th colspan="2">Berkas Pengajuan</th>
          <th colspan="2">Inputan aplikasi pengajuan (Pcare)</th>
          ${includeKet ? `<th rowspan="2">Ket.</th>` : ""}
        </tr>
        <tr>
          <th>Jumlah Kasus</th>
          <th>Jumlah Biaya</th>
          <th>Jumlah Kasus</th>
          <th>Jumlah Biaya</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
        <tr style="font-weight:bold;">
          <td colspan="2" class="text-center">Jumlah</td>
          <td class="text-center">${fmtNum(total.ajuanK)}</td>
          <td class="text-right">${fmtNum(total.ajuanB)}</td>
          <td class="text-center">${fmtNum(total.pcareK)}</td>
          <td class="text-right">${fmtNum(total.pcareB)}</td>
          ${includeKet ? `<td></td>` : ""}
        </tr>
      </tbody>
    </table>
  `;
}

function templateBaKelengkapan() {
  return `
    <div>
      <div class="doc-title">BERITA KELENGKAPAN BERKAS KLAIM NON-KAPITASI</div>
      <p style="text-align:justify;">
        Pada hari ini ${fmtHariTanggal(state.tanggalTerima)} BPJS Kesehatan ${state.kantorCabang} telah menerima klaim FKTP ${state.namaPuskesmas} bulan pelayanan ${state.bulanPelayanan}, dengan rincian sebagai berikut
      </p>
      ${tabelPengajuanHtml(true)}
      <p style="text-align:justify;">
        Untuk Selanjutnya akan dilakukan proses verifikasi oleh BPJS Kesehatan ${state.kantorCabang} sesuai dengan ketentuan yang berlaku.
      </p>
      <p style="text-align:justify;">
        Demikian berita kelengkapan berkas ini dibuat untuk dipergunakan sebagaimana mestinya, atas perhatian dan kerjasamanya diucapkan terima kasih.
      </p>
      <table style="width:100%; margin-top:24px; text-align:center;">
        <tr>
          <td style="width:50%;">Penerima Klaim<br>Staf Administrasi Klaim<br><br><br><br>Yuni Sabrina Effendy</td>
          <td style="width:50%;">Pengaju Klaim<br>${state.namaPuskesmas}<br><br><br><br>______________________</td>
        </tr>
        <tr>
          <td colspan="2" style="padding-top:24px;">
            Menyetujui,<br>
            Kepala Bagian Penjaminan Manfaat dan Utilisasi<br><br><br><br>
            <strong>${state.namaKabag || "Prima Rezkiah"}</strong>
          </td>
        </tr>
      </table>
    </div>
  `;
}

function templateBaSerahTerima() {
  return `
    <div>
      <div class="doc-title">BERITA SERAH TERIMA BERKAS KLAIM NON-KAPITASI</div>
      <p style="text-align:justify;">
        Pada hari ini ${fmtHariTanggal(state.tanggalTerima)} BPJS Kesehatan ${state.kantorCabang} telah menerima klaim FKTP ${state.namaPuskesmas} bulan pelayanan ${state.bulanPelayanan} dengan rincian sebagai berikut.
      </p>
      ${tabelPengajuanHtml(true)}
      <p style="text-align:justify;">
        Demikian berita serah terima berkas ini dibuat untuk dipergunakan sebagaimana mestinya, atas perhatian dan kerjasamanya diucapkan terima kasih.
      </p>
      <div style="margin-top:24px;">
        Penerima Klaim<br>Staf Administrasi Klaim<br><br><br><br>
        Yuni Sabrina Effendy
      </div>
    </div>
  `;
}

function templateBaVerifikasi() {
  const total = hitungTotal();
  const rows = state.items.map((item, i) => `
    <tr>
      <td class="text-center">${i + 1}</td>
      <td>${item.jenis}</td>
      <td class="text-center">${item.layakK ? fmtNum(item.layakK) : ""}</td>
      <td class="text-right">${item.layakB ? fmtRupiah(item.layakB) : ""}</td>
      <td class="text-center">${item.pendingK ? fmtNum(item.pendingK) : ""}</td>
      <td class="text-right">${item.pendingB ? fmtRupiah(item.pendingB) : ""}</td>
      <td class="text-center">${item.disputeK ? fmtNum(item.disputeK) : ""}</td>
      <td class="text-right">${item.disputeB ? fmtRupiah(item.disputeB) : ""}</td>
      <td class="text-center">${fmtNum(item.tidakK)}</td>
      <td class="text-right">${item.tidakB ? fmtNum(item.tidakB) : "0"}</td>
    </tr>
  `).join("");

  return `
    <div>
      <div class="doc-title">BERITA HASIL VERIFIKASI KLAIM NON-KAPITASI</div>
      <p style="text-align:justify;">
        Pada hari ini ${fmtHariTanggal(state.tanggalVerifikasi)} setelah pihak BPJS Kesehatan ${state.kantorCabang} telah melakukan verifikasi untuk tagihan klaim yang diberikan oleh pihak ${state.namaPuskesmas} bulan pelayanan ${state.bulanPelayanan}, dengan hasil verifikasi sebagai berikut.
      </p>
      <table class="doc-table">
        <thead>
          <tr>
            <th rowspan="2">No</th>
            <th rowspan="2">Jenis Pelayanan</th>
            <th colspan="2">Layak</th>
            <th colspan="2">Pending</th>
            <th colspan="2">Dispute</th>
            <th colspan="2">Tidak Layak</th>
          </tr>
          <tr>
            <th>Kasus</th><th>Biaya</th>
            <th>Kasus</th><th>Biaya</th>
            <th>Kasus</th><th>Biaya</th>
            <th>Kasus</th><th>Biaya</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
          <tr style="font-weight:bold;">
            <td colspan="2" class="text-center">Jumlah</td>
            <td class="text-center"></td>
            <td class="text-right">${fmtRupiah(total.layakB)}</td>
            <td class="text-center"></td>
            <td class="text-right">${total.pendingB ? fmtRupiah(total.pendingB) : ""}</td>
            <td class="text-center"></td>
            <td class="text-right">${total.disputeB ? fmtRupiah(total.disputeB) : ""}</td>
            <td class="text-center"></td>
            <td class="text-right">${fmtRupiah(total.tidakB)}</td>
          </tr>
        </tbody>
      </table>
      <p>Berdasarkan hasil verifikasi di atas maka:</p>
      <ol style="margin-left:18px; text-align:justify;">
        <li>Klaim dengan status verifikasi LAYAK akan di bayarkan sesuai dengan ketentuan yang berlaku.</li>
        <li>Klaim dengan status PENDING masih memerlukan konfirmasi Fasilitas Kesehatan, rekapitulasi klaim pending terlampir.</li>
        <li>Klaim dengan status verifikasi DISPUTE masih memerlukan pembahasan lanjutan untuk penyelesaiannya, rekapitulasi klaim DISPUTE terlampir.</li>
        <li>Klaim dengan verifikasi TIDAK LAYAK merupakan klaim yang tidak sesuai dengan ketentuan yang berlaku, rekapitulasi klaim TIDAK LAYAK terlampir.</li>
      </ol>
      <p style="margin-top:8px; text-align:justify;">
        Demikian berita hasil verifikasi ini dibuat untuk dipergunakan sebagaimana mestinya, atas perhatian dan kerjasamanya diucapkan terima kasih.
      </p>
      <table style="width:100%; margin-top:28px; text-align:center;">
        <tr>
          <td style="width:50%;">Kabag PMU ${state.kantorCabang}<br><br><br><br><br><strong>${state.namaKabag || ".........."}</strong></td>
          <td style="width:50%;">${state.kotaBa}, ${fmtTanggalSingkat(state.tanggalVerifikasi)}<br>${state.namaPuskesmas}<br><br><br><br><br>________________________________</td>
        </tr>
      </table>
    </div>
  `;
}

function renderDokumen() {
  const el = document.getElementById("dokumenA4");
  if (state.activeTab === "kelengkapan") {
    el.innerHTML = templateBaKelengkapan();
  } else if (state.activeTab === "serahterima") {
    el.innerHTML = templateBaSerahTerima();
  } else if (state.activeTab === "verifikasi") {
    el.innerHTML = templateBaVerifikasi();
  } else {
    el.innerHTML = `
      ${templateBaKelengkapan()}
      <div class="page-break"></div>
      ${templateBaSerahTerima()}
      <div class="page-break"></div>
      ${templateBaVerifikasi()}
    `;
  }
}

document.getElementById("kantorCabang").addEventListener("input", (e) => { state.kantorCabang = e.target.value; renderDokumen(); });
document.getElementById("namaPuskesmas").addEventListener("input", (e) => { state.namaPuskesmas = e.target.value; renderDokumen(); });
document.getElementById("bulanPelayanan").addEventListener("input", (e) => { state.bulanPelayanan = e.target.value; renderDokumen(); });
document.getElementById("tanggalTerima").addEventListener("change", (e) => { state.tanggalTerima = e.target.value; renderDokumen(); });
document.getElementById("tanggalVerifikasi").addEventListener("change", (e) => { state.tanggalVerifikasi = e.target.value; renderDokumen(); });
document.getElementById("kotaBa").addEventListener("input", (e) => { state.kotaBa = e.target.value; renderDokumen(); });
document.getElementById("namaKabag").addEventListener("input", (e) => { state.namaKabag = e.target.value; renderDokumen(); });
document.getElementById("namaStafKlaim").addEventListener("input", (e) => { state.namaStafKlaim = e.target.value; renderDokumen(); });

document.getElementById("btnTambahBaris").addEventListener("click", () => {
  state.items.push({ jenis: "Pelayanan Baru", ajuanK: 0, ajuanB: 0, pcareK: 0, pcareB: 0, ket: "", layakK: 0, layakB: 0, pendingK: 0, pendingB: 0, disputeK: 0, disputeB: 0, tidakK: 0, tidakB: 0 });
  renderFormPelayanan();
  renderDokumen();
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.activeTab = btn.dataset.ba;
    renderDokumen();
  });
});

document.getElementById("excelInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    const data = new Uint8Array(evt.target.result);
    const wb = XLSX.read(data, { type: "array" });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);
    if (rows.length > 0) {
      state.items = rows.map((r) => ({
        jenis: r["Jenis Pelayanan"] || r["jenis"] || "-",
        ajuanK: Number(r["Berkas Kasus"] || r["Ajuan Kasus"] || r["Jumlah Kasus"] || 0),
        ajuanB: Number(r["Berkas Biaya"] || r["Ajuan Biaya"] || r["Jumlah Biaya"] || 0),
        pcareK: Number(r["Pcare Kasus"] || r["Inputan Kasus"] || 0),
        pcareB: Number(r["Pcare Biaya"] || r["Inputan Biaya"] || 0),
        ket: r["Ket"] || r["Keterangan"] || "",
        layakK: Number(r["Layak Kasus"] || 0),
        layakB: Number(r["Layak Biaya"] || 0),
        pendingK: Number(r["Pending Kasus"] || 0),
        pendingB: Number(r["Pending Biaya"] || 0),
        disputeK: Number(r["Dispute Kasus"] || 0),
        disputeB: Number(r["Dispute Biaya"] || 0),
        tidakK: Number(r["Tidak Layak Kasus"] || 0),
        tidakB: Number(r["Tidak Layak Biaya"] || 0)
      }));
      renderFormPelayanan();
      renderDokumen();
    }
  };
  reader.readAsArrayBuffer(file);
});

document.getElementById("btnDownloadWord").addEventListener("click", () => {
  const content = document.getElementById("dokumenA4").innerHTML;
  const wordHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office'
          xmlns:w='urn:schemas-microsoft-com:office:word'
          xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><style>
      body { font-family: "Times New Roman", serif; font-size: 11.5pt; }
      table { border-collapse: collapse; width: 100%; }
      .doc-table th, .doc-table td { border: 1px solid #000; padding: 4px 6px; font-size: 9.5pt; }
      .doc-title { text-align: center; font-weight: bold; font-size: 12.5pt; margin-bottom: 12px; }
      .text-center { text-align: center; } .text-right { text-align: right; }
      .page-break { page-break-before: always; }
    </style></head>
    <body>${content}</body></html>
  `;
  const blob = new Blob(["\ufeff", wordHtml], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `BA-${state.activeTab}-${state.namaPuskesmas}.doc`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnDownloadPdf").addEventListener("click", () => {
  const element = document.getElementById("dokumenA4");
  html2pdf().set({
    margin: 12,
    filename: `BA-${state.activeTab}-${state.namaPuskesmas}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  }).from(element).save();
});

document.getElementById("kantorCabang").value = state.kantorCabang;
document.getElementById("namaPuskesmas").value = state.namaPuskesmas;
document.getElementById("bulanPelayanan").value = state.bulanPelayanan;
document.getElementById("tanggalTerima").value = state.tanggalTerima;
document.getElementById("tanggalVerifikasi").value = state.tanggalVerifikasi;
renderFormPelayanan();
renderDokumen();