/**
 * FUNGSI KODE: historyTimeline.ts
 * Halaman Bona (Modern Batak Heritage Editorial) — 100% Hata Batak Toba
 * - Scroll Progress Bar + GSAP & ScrollTrigger + Gorga SVG Path Reveal
 * - Hero Editorial + 3 Statistik Dinamis + Ilustrasi Samosir
 * - Bona Ni Marga & 2 Pilar Digitalisasi Tarombo
 * - 3 Kartu Dangka Ompu Bolon (3D Perspective Tilt) + Modal Hatorangan & Filter Langsung tu Bagan
 * - Bento Grid Arsitektur Tarombo
 * - Sticky Storytelling (Kamus Tutur Expandable + 7 Babak Turiturian)
 * - Profil Ompu & Natua-tua Panyusun + Umpasa
 * - Galeri Horizontal & Hata Huhuasi (Slider)
 * - Formulir Pangidoan Paturehon Data (/api/claims)
 */
import { gsap, bindPerspectiveTilt, animateGorgaPaths, animateModalEntrance, prefersReducedMotion } from "./motion.js";
import { GORGA_DIVIDER_SVG, GORGA_CREST_SVG } from "./gorgaAssets.js";
import { showToast } from "./toast.js";
import { API_BASE_URL, fetchWithTimeout, getAuthHeaders, readJsonArrayStorage, trapFocusInContainer } from "./config.js";
import { t } from "./i18n.js";

const historyGsapContexts = new Map<string, gsap.Context>();
const historyScrollCleanups = new Map<string, () => void>();

interface BranchDetailInfo {
  key: string;
  filterValue: string;
  title: string;
  order: string;
  color: string;
  bonaPasogit: string;
  summary: string;
  notes: string;
}

const branchDetails: Record<string, BranchDetailInfo> = {
  dukit: {
    key: "dukit",
    filterValue: "Dukit Talun",
    title: "Op. Dukit Talun",
    order: "Anak Siangkangan",
    color: "#9D2929",
    bonaPasogit: "Huta Sangkal Sibatubatu, Samosir",
    summary: "Anak siangkangan ni Raja Sinalin (Raja Sidabukke) na maringanan di bona pasogit Sangkal Sibatubatu.",
    notes: "Godangan pinompar ni Op. Dukit Talun mar-hulahula tu marga Napitu jala mangaramoti tugu dohot prasasti batu di Samosir."
  },
  lipan: {
    key: "lipan",
    filterValue: "Guru Marsait Lipan",
    title: "Op. Guru Marsait Lipan",
    order: "Anak Paduahon",
    color: "#C69B52",
    bonaPasogit: "Huta Silalahi Nabolak",
    summary: "Anak paduahon ni Raja Sinalin na laho marhuta tu Silalahi Nabolak jala gabe partomuan ni tutur.",
    notes: "Alani ndang marpinompar langsung, Op. Guru Marsait Lipan mangain anak ni anggina Op. Ni Unggul, i ma Ompu Ombing, na marserak tu Tongging dohot Simalungun."
  },
  unggul: {
    key: "unggul",
    filterValue: "Ni Unggul",
    title: "Op. Ni Unggul",
    order: "Anak Siampudan",
    color: "#3B5B75",
    bonaPasogit: "Huta Sidabungke, Samosir",
    summary: "Anak siampudan ni Raja Sinalin na rap maringanan di Huta Sidabungke jala manuraphon godang dangka di parserahan.",
    notes: "Sian garis ni Op. Ni Unggul tubu Ompu Ombing na marserak tu Tanah Karo, Pakpak Dairi, dohot Simalungun."
  }
};

export async function initHistoryTimeline(containerId: string) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const existingCtx = historyGsapContexts.get(containerId);
  if (existingCtx) {
    existingCtx.revert();
    historyGsapContexts.delete(containerId);
  }
  historyScrollCleanups.get(containerId)?.();
  historyScrollCleanups.delete(containerId);

  let totalMembers = 42;
  let totalGenerations = 7;
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/api/genealogy/stats`, {}, 2000);
    if (res.ok) {
      const json = await res.json();
      if (json?.data?.totalMembers) totalMembers = json.data.totalMembers;
      if (json?.data?.totalGenerations) totalGenerations = json.data.totalGenerations;
    } else {
      throw new Error("Stats offline");
    }
  } catch {
    try {
      const seedRes = await fetchWithTimeout(`${(import.meta as any).env?.BASE_URL || "/"}seed.json`, {}, 2000);
      if (seedRes.ok) {
        const seedJson = await seedRes.json();
        const arr = Array.isArray(seedJson) ? seedJson : [];
        if (arr.length > 0) {
          totalMembers = arr.length;
          totalGenerations = Math.max(...arr.map((x: any) => Number(x.generationLevel) || 1));
        }
      }
    } catch {
      // Pakai nilai default
    }
  }

  const baseUrl = (import.meta as any).env?.BASE_URL || "/";

  const detailedHistory = [
    {
      num: "01",
      era: "Babak I · Bona Ni Pinompar di Sibatubatu",
      title: "Huta Sangkal Sibatubatu & Parsadaan Napitu Raja",
      text: "Di na jolo, di Huta Sangkal Sibatubatu Samosir, maringanan do parsadaan ni Napitu Raja rap dohot Ompu Boru Malau, maranak tolu: Ompu Bahal Batu, Ompu Bunga Dapdap, dohot Raja Sinalin (Sidabungke).",
      quote: "Napitu Raja marurat sian Sangkal Sibatubatu, maranak tolu sian Ompu Boru Malau."
    },
    {
      num: "02",
      era: "Babak II · Pangalaosion Tona Ni Raja Nai Ambaton",
      title: "Sangkap Ni Raja Sinalin Mangoli Boru Sidabutar",
      text: "Anak siangkangan ni Napitu Raja na margoar Raja Sinalin lomo rohana mangoli boru ni Raja Sidabutar, hape marga Sidabutar dohot Napitu sarupa pomparan Parna na dihot Tona ni Raja Nai Ambaton.",
      quote: "Tona ni Raja Nai Ambaton: Sisada anak sisada boru, na so jadi marsioli."
    },
    {
      num: "03",
      era: "Babak III · Uhum Adat & Harangan Pamburuon",
      title: "Pamburuon Tu Harangan & Mambungka Hauma",
      text: "Alani pangalaosion adat i, dipabali Napitu Raja ma Raja Sinalin rap dohot Boru Sidabutar tu tonga ni harangan. Disi ma nasida mambungka hauma jala marpinompar dao sian parsaoran ni huta.",
      quote: "Mambungka hauma di tonga harangan, dao sian pardomuan sosial."
    },
    {
      num: "04",
      era: "Babak IV · Horja Bius Sibatubatu",
      title: "‘Bungke On Ma Di Au’ — Bona Ni Goar Sidabukke",
      text: "Tikki Horja Bius di Sangkal Sibatubatu, disuru Napitu Raja ma mangalapi anakna i. Alai didok Raja Sinalin huhut manangkul: ‘Di hamu ma pestamu na i, bungke on ma di au.’ Jadi dijou halak ma ibana Si Bungke / Sidabukke.",
      quote: "‘Di hamu ma pestamu na i, bungke on ma di au’ — bona ni goar Sidabukke."
    },
    {
      num: "05",
      era: "Babak V · Ruhut Tutur Imbaru",
      title: "Adat Mar-Hulahula Tu Boru Napitu & Marga Parna",
      text: "Marga Sidabungke di Sibatubatu gabe mar-hulahula tu marga Napitu dohot marga Parna na asing, songon i gabe jongjong sandiri di ruar ni Parsadaan Nai Ambaton (Parna).",
      quote: "Sidabungke mar-hulahula tu Napitu, gabe ruar sian ruhut parsadanan Parna."
    },
    {
      num: "06",
      era: "Babak VI · Tolu Dangka Ompu",
      title: "Op. Dukit Talun, Guru Marsait Lipan, & Op. Ni Unggul",
      text: "Tolu anak ni Raja Sinalin na manoruskon marga Sidabukke: Op. Dukit Talun di Sibatubatu, Guru Marsait Lipan di Silalahi Nabolak, dohot Op. Ni Unggul di Huta Sidabungke.",
      quote: "Tolu dangka ompu na manuraphon rami ni pomparan sahat tu sadari on."
    },
    {
      num: "07",
      era: "Babak VII · Parserahan Tu Simalungun & Tongging",
      title: "Ompu Ombing & Goar Saragih Sidabungke",
      text: "Ompu Ombing na diain Guru Marsait Lipan marale-ale dohot Ompu Partumpuan Saragi di Tongging, marhasohotan tu Boru Silalahi, jala pinomparna marserak tu Simalungun mamangke goar Saragih Sidabungke.",
      quote: "Hatorangan tutur Saragi/Saragih Sidabungke sian bona Ompu Ombing."
    }
  ];

  const testimonials = [
    {
      quote: "Marhite tarombo digital on, angka sundut na poso di parserahan boi tangkas mananda tutur Dalihan Na Tolu jala ndang mago jejak bona pasogit.",
      author: "St. M. Sidabukke",
      role: "Natua-tua Adat Parsadaan · Samosir"
    },
    {
      quote: "Pamisahon ni catatan parripean dohot urutan ianakhon mansai mangurupi hami tikki mangarade ulaon adat asa unang sala manjou hulahula manang boru.",
      author: "Ir. R. Sidabukke",
      role: "Pomparan Op. Dukit Talun · Jakarta"
    },
    {
      quote: "Bagan tarombo interaktif dohot turi-turian Jujur Ngolu mambahen angka ianakhon lomo rohana marsiajar barita ni Raja Sinalin dohot tolu dangka ompu.",
      author: "Drs. H. Saragih Sidabungke",
      role: "Pomparan Parserahan · Pematangsiantar"
    }
  ];

  container.innerHTML = `
    <div id="${containerId}-landing" style="display: flex; flex-direction: column; gap: 64px; padding-bottom: 40px;">

      <!-- 1. HERO SECTION -->
      <section class="ot-history-hero yv-hero">
        <div style="display: flex; flex-direction: column; gap: 18px;">
          <div class="ot-yovela-eyebrow">
            <span class="ot-gorga-crest" style="display: inline-flex; align-items: center;">${GORGA_CREST_SVG}</span>
            <span class="font-batak">ᯂᯬᯒᯘ᯲ · ᯅᯬᯉ ᯇᯘᯬᯎᯪᯖ᯲ ᯘᯔᯬᯘᯪᯒ᯲</span>
          </div>

          <h1 class="ot-hero-title yv-reveal-text">
            Mangaramoti Tutur &amp; Jejak Ompu <span style="color: var(--accent-red); font-style: italic;">Raja Sidabukke</span>
          </h1>

          <p class="yv-reveal-text" style="margin: 0; font-size: 14.5px; line-height: 1.7; color: var(--text-secondary);">
            Arsip digital tarombo pomparan Raja Sinalin sian Sangkal Sibatubatu, Samosir—padomuhon bagan tarombo interaktif, riwayat Jujur Ngolu, dohot catatan tutur adat tu sude sundut.
          </p>

          <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 4px;">
            <button id="yv-btn-open-tree" class="ot-btn-primary" type="button" style="height: 44px; padding: 0 22px; border-radius: 10px; font-weight: 600;">
              Bungka Bagan Tarombo
              <svg class="ui-icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button id="yv-btn-scroll-about" class="ot-btn-secondary" type="button" style="height: 44px; padding: 0 20px; border-radius: 10px;">
              Parsiajari Bona Ni Marga
            </button>
          </div>

          <div class="ot-yovela-metrics" style="margin-top: 8px; padding-top: 18px;">
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="${totalGenerations}">0</strong>
              <span>Rongkanan Sundut</span>
            </div>
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="${totalMembers}">0</strong>
              <span>Torop Ni Pomparan</span>
            </div>
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="3">0</strong>
              <span>Dangka Ompu Bolon</span>
            </div>
          </div>
        </div>

        <div class="yv-parallax-media" style="display: flex; flex-direction: column; gap: 12px;">
          <div class="ot-history-media-frame" style="box-shadow: var(--shadow-lg); border-radius: 18px;">
            <img src="${baseUrl}samosir-heritage.svg" alt="Ilustrasi Ruma Bolon Batak Toba dohot Tugu Raja Sidabukke di Samosir" />
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: var(--bg-elevated); border: 1px solid var(--border-color); border-radius: 12px;">
            <span style="font-size: 12.5px; color: var(--text-secondary); font-weight: 500;">Sangkal Sibatubatu · Samosir</span>
            <span class="font-editorial" style="font-size: 13.5px; font-style: italic; color: var(--accent-red); font-weight: 600;">Parpadanan 1950</span>
          </div>
        </div>
      </section>

      <!-- 2. BONA NI MARGA & 2 PILAR DIGITALISASI -->
      <section id="sec-about" class="ot-history-cultural-grid yv-section">
        <div class="ot-stacked-media">
          <div class="ot-history-media-frame" style="border-radius: 16px; box-shadow: var(--shadow-md);">
            <img src="${baseUrl}samosir-heritage.svg" alt="Bona Pasogit Raja Sidabukke" />
          </div>
          <div class="ot-stacked-secondary">
            <img src="${baseUrl}ulos-gorga-heritage.svg" alt="Ornamen Gorga dohot Ulos" style="width: 100%; display: block;" />
          </div>
        </div>

        <div class="ot-card" style="padding: 32px; gap: 18px; justify-content: center;">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯅᯬᯉ ᯇᯘᯬᯎᯪᯖ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 30px; font-weight: 700; color: var(--text-main); line-height: 1.2;">
            Sian Sangkal Sibatubatu Tu Arsip Digital Sude Sundut
          </h2>
          <p style="margin: 0; font-size: 14px; line-height: 1.75; color: var(--text-secondary);">
            Mamungka sian turi-turian ni Raja Sinalin (Sidabukke) di Huta Sangkal Sibatubatu, tarombo on diwarishon marhite tutur lisan, batu ginjang prasasti tugu, dohot Naskah Parpadanan 1950 asa sude pomparan hot sada di Dalihan Na Tolu.
          </p>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 4px;">
            <div style="padding: 16px; border-radius: 12px; background: var(--bg-elevated); border: 1px solid var(--border-color);">
              <strong style="display: block; font-size: 13.5px; color: var(--text-main); margin-bottom: 4px;">01. Sintong Hombar Tu Prasasti</strong>
              <span style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; display: block;">Manjaga hasintongan ni data tokoh hombar tu batu nisan tugu dohot panindangion ni natua-tua adat.</span>
            </div>
            <div style="padding: 16px; border-radius: 12px; background: var(--bg-elevated); border: 1px solid var(--border-color);">
              <strong style="display: block; font-size: 13.5px; color: var(--text-main); margin-bottom: 4px;">02. Mura Tu Parserahan</strong>
              <span style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; display: block;">Mangurupi pomparan di dia pe maringanan manulusuri sundut, parripean, jala mangidohon paturehon data.</span>
            </div>
          </div>
        </div>
      </section>

      <div class="ot-gorga-divider" aria-hidden="true"><span class="ot-gorga-divider-line"></span>${GORGA_DIVIDER_SVG}<span class="ot-gorga-divider-line"></span></div>

      <!-- 3. TOLU DANGKA OMPU + MODAL HATORANGAN (3D Tilt Cards) -->
      <section id="sec-cabang" class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯖᯬᯞᯮ ᯑᯰᯂ ᯀᯬᯔ᯲ᯇᯮ</span>
          <h2 class="ot-section-title">Tolu Dangka Utama Ni Raja Sinalin</h2>
          <p style="margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.6;">
            Pillit sada dangka ompu laho manjaha barita singkatna manang langsung mamillit dangka i di bagan tarombo.
          </p>
        </div>

        <div class="ot-yovela-pillars">
          ${(["dukit", "lipan", "unggul"] as const)
            .map((key, idx) => {
              const b = branchDetails[key];
              return `
                <article class="ot-yovela-pillar-card ot-card-tilt">
                  <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: ${b.color};">0${idx + 1} · ${b.order}</span>
                  <h3 class="ot-card-title" style="font-size: 21px;">${b.title}</h3>
                  <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">${b.summary}</p>
                  <div style="margin-top: auto; padding-top: 12px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span style="font-size: 11.5px; color: var(--text-muted);">${b.bonaPasogit}</span>
                    <button type="button" class="ot-btn-secondary yv-btn-branch-detail" data-branch-key="${b.key}" style="height: 32px; padding: 0 12px; font-size: 12px;">Bereng Hatorangan</button>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>

      <!-- 4. BENTO GRID ARSITEKTUR ARSIP -->
      <section class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯇᯒ᯲ᯘᯑᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Arsitektur Arsip Tarombo Na Modern</h2>
          <p style="margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.6;">
            Dirancang khusus laho mangatur ruhut tutur Batak Toba marhite struktur data na tangkas jala mura dijaha.
          </p>
        </div>

        <div class="ot-bento-4">
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">01 · BAGAN INTERAKTIF</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Bagan &amp; Dangka Interaktif</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Kanvas tarombo mar-gaya cabang GitHub na boi di-zoom dua arah, manorangi garis ompu, jala mangalului goar tokoh satongkin.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-gold); font-weight: 600;">02 · RUHUT TUTUR</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Pamisahon Parripean &amp; Ianakhon</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Ganup simpul mamisahkon barita parripean (istri/boru) sian urutan ianakhon asa tutur hulahula dohot boru ndang marbalik.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">03 · BARITA NGOLU</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Riwayat Jujur Ngolu</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manimpan catatan pardalanan ngolu, huta bona pasogit, dohot jejak parserahan ni tokoh di bagasan modal hatorangan.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-blue); font-weight: 600;">04 · VERIFIKASI DATA</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Status Turiturian &amp; Estimasi</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manandai status ngolu (Mangolu / Marujung Ngolu) dohot mamillit data naung sah prasasti sian pangidoan paturehon imbaru.
            </p>
          </div>
        </div>
      </section>

      <div class="ot-gorga-divider" aria-hidden="true"><span class="ot-gorga-divider-line"></span>${GORGA_DIVIDER_SVG}<span class="ot-gorga-divider-line"></span></div>

      <!-- 5. STICKY STORYTELLING: KRONOLOGI 7 BABAK & KAMUS TUTUR EXPANDABLE -->
      <section id="sec-sejarah" class="ot-sticky-story yv-section">
        <aside class="ot-sticky-left">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯖᯮᯒᯪᯖᯮᯒᯪᯀᯉ᯲</span>
          <h2 class="ot-section-title" style="line-height: 1.18;">
            Kronologi 7 Babak &amp; Kamus Tutur
          </h2>
          <p style="margin: 0; font-size: 13.5px; color: var(--text-secondary); line-height: 1.65;">
            Panel hambirang on hot mandampingi tikki hamu manulusuri pitu babak turiturian Raja Sidabukke. Klik istilah di toru on laho mambungka hatoranganna.
          </p>
          <div id="yv-babak-pills" class="ot-babak-pills" aria-label="Lompat Babak Turiturian">
            ${["I", "II", "III", "IV", "V", "VI", "VII"]
              .map((rom, idx) => `<button type="button" class="ot-babak-pill${idx === 0 ? " active" : ""}" data-babak="${idx}">Babak ${rom}</button>`)
              .join("")}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 12px;">
            <span style="font-size: 11.5px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Kamus Tutur</span>
            <button id="yv-btn-toggle-kamus" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px; color: var(--accent-red);">Bungka Sude</button>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 12.5px;">
            <div class="ot-card-expandable open" role="button" tabindex="0" aria-expanded="true" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Sundut</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Tingkatan generasi sian Ompu Parsadaan sahat tu pinompar saonari.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Parripean</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Catatan istri manang marga boru na nioli ni sada tokoh.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Bona Pasogit</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Huta haroroan ni ompu najolo (Huta Sangkal Sibatubatu).</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Jujur Ngolu</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Riwayat ngolu, parserahan, dohot ulaon ni tokoh di tingkina.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Hulahula</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Keluarga parboruon (pihak pemberi istri) na dipasangap di ulaon adat Dalihan Na Tolu.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Boru / Bere</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Keluarga na mangoli boru Sidabukke dohot angka ianakhon nasida (bere).</div></div>
            </div>
          </div>
        </aside>

        <div class="ot-story-timeline-rail">
          ${detailedHistory
            .map(
              (item) => `
            <div class="ot-story-node">
              <span class="ot-story-node-dot">${item.num}</span>
              <article class="ot-timeline-card yv-story-card" style="padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <span style="font-size: 11.5px; font-weight: 600; color: var(--accent-red);">${item.era}</span>
                </div>
                <h3 class="font-editorial" style="margin: 0; font-size: 22px; font-weight: 700; color: var(--text-main);">${item.title}</h3>
                <p style="margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--text-secondary);">${item.text}</p>
                <blockquote class="font-editorial ot-timeline-quote" style="margin: 0; font-size: 15px;">“${item.quote}”</blockquote>
              </article>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <!-- 6. PROFIL OMPU & NATUA-TUA PANYUSUN + UMPASA -->
      <section class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯀᯬᯔ᯲ᯇᯮ ᯇᯒ᯲ᯘᯑᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Tokoh Ompu &amp; Natua-tua Panyusun</h2>
        </div>

        <div class="ot-yovela-pillars">
          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">SUNDUT G1 · OMPU PARSADAAN</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Raja Sinalin (Sidabukke)</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Anak siangkangan ni Napitu Raja na gabe bona ni marga Sidabukke jala manuraphon tolu dangka ompu di Samosir.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Bona ni pinompar na manuraphon tutur sahat tu sude parserahan.”
            </p>
          </div>

          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">ARSIP PARPADANAN 1950</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Natua-tua Adat Sibatubatu</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Papunguhon naskah parpadanan dohot prasasti tugu taon 1982 gabe rujukan na sintong di tarombo pomparan.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Anakhonhi do hamoraon di ahu, tarombo do sulu-sulu ni tutur.”
            </p>
          </div>

          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-blue); font-weight: 600;">KURATOR TAROMBO DIGITAL</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Pengurus Parsadaan</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manguji jala manolopi pangidoan paturehon sundut imbaru sian angka keluarga di bona pasogit dohot parserahan.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Horas tondi madingin, pir tondi matogu.”
            </p>
          </div>
        </div>
      </section>

      <!-- 7. GALERI HORIZONTAL & HATA HUHUASI SLIDER -->
      <section class="ot-yovela-section yv-section">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap;">
          <div class="ot-yovela-section-head">
            <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯎᯞᯩᯒᯪ ᯉᯘ᯲ᯂᯂ᯲</span>
            <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Galeri Dokumentasi &amp; Hata Huhuasi</h2>
          </div>
          <div style="display: flex; gap: 8px;">
            <button id="yv-gal-prev" class="ot-btn-secondary" type="button" aria-label="Geser galeri ke kiri" style="width: 36px; padding: 0;">&lsaquo;</button>
            <button id="yv-gal-next" class="ot-btn-secondary" type="button" aria-label="Geser galeri ke kanan" style="width: 36px; padding: 0;">&rsaquo;</button>
          </div>
        </div>

        <div id="yv-gallery-track" class="ot-gallery-track">
          <div class="ot-gallery-slide">
            <img src="${baseUrl}samosir-heritage.svg" alt="Tugu Parningotan Samosir" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Prasasti Tugu 1982</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Pamasu-masuon Tugu Raja Sidabukke di Bona Pasogit.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${baseUrl}ulos-gorga-heritage.svg" alt="Ornamen Gorga Desa Na Ualu" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Ornamen Gorga &amp; Ulos</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Tanda parsadaan Dalihan Na Tolu marga Sidabukke.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${baseUrl}samosir-heritage.svg" alt="Ruma Bolon Sangkal Sibatubatu" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Huta Sangkal Sibatubatu</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Inganan haroroan ni Raja Sinalin di pulo Samosir.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${baseUrl}ulos-gorga-heritage.svg" alt="Naskah Parpadanan 1950" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Naskah Parpadanan 1950</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Arsip na manuratkon tolu dangka ni ompu bolon.</span>
            </div>
          </div>
        </div>

        <!-- Hata Huhuasi Slider -->
        <div class="ot-card" style="padding: 28px; gap: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">Hata Huhuasi Ni Natua-tua &amp; Parserahan · <span id="yv-testi-counter">1 / ${testimonials.length}</span></span>
            <div style="display: flex; gap: 8px;">
              <button id="yv-testi-prev" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Najolo</button>
              <button id="yv-testi-next" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Muse</button>
            </div>
          </div>
          <blockquote id="yv-testi-quote" class="font-editorial" style="margin: 0; font-size: 22px; font-style: italic; color: var(--text-main); line-height: 1.45;">
            “${testimonials[0].quote}”
          </blockquote>
          <div>
            <strong id="yv-testi-author" style="font-size: 13.5px; color: var(--text-main);">${testimonials[0].author}</strong>
            <span id="yv-testi-role" style="font-size: 12px; color: var(--text-muted); margin-left: 8px;">${testimonials[0].role}</span>
          </div>
        </div>
      </section>

      <!-- 8. FORMULIR PANGIDOAN PATUREHON DATA -->
      <section id="sec-ajukan" class="ot-landing-form-grid yv-section">
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯇᯰᯎᯪᯑᯬᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main); line-height: 1.18;">
            Tongos Pangidoan Paturehon Data
          </h2>
          <p style="margin: 0; font-size: 13.5px; color: var(--text-secondary); line-height: 1.7;">
            Angka dongan tubu manang pinompar di parserahan na so tarsurat dope goarna boi manongos goar, dangka ni ompu, dohot silsilah ni amang/parripean asa dipareso pengurus.
          </p>
        </div>

        <form id="yv-form-submit-claim" style="display: flex; flex-direction: column; gap: 12px;">
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label class="ot-label" for="yv-claim-name">Goar Lengkap</label>
              <input id="yv-claim-name" class="ot-input" style="width: 100%;" required placeholder="Umpama: Gindo Sidabukke" />
            </div>
            <div>
              <label class="ot-label" for="yv-claim-branch">Dangka Ni Ompu</label>
              <select id="yv-claim-branch" class="ot-select" style="width: 100%; height: 38px;">
                <option value="Op. Dukit Talun">Op. Dukit Talun</option>
                <option value="Op. Guru Marsait Lipan">Op. Guru Marsait Lipan</option>
                <option value="Op. Ni Unggul">Op. Ni Unggul</option>
              </select>
            </div>
          </div>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label class="ot-label" for="yv-claim-gen">Sundut Pa-</label>
              <input id="yv-claim-gen" type="number" min="1" max="30" class="ot-input" style="width: 100%;" required placeholder="Umpama: 8" />
            </div>
            <div>
              <label class="ot-label" for="yv-claim-wa">Nomor WhatsApp</label>
              <input id="yv-claim-wa" class="ot-input" style="width: 100%;" required placeholder="0812xxxxxxxx" />
              <small id="yv-claim-wa-hint" class="ot-field-hint">Format: 0812xxxxxxxx manang 62812xxxxxxxx</small>
            </div>
          </div>

          <div>
            <label class="ot-label" for="yv-claim-family">Goar Ni Amang, Inang, &amp; Parripean</label>
            <textarea id="yv-claim-family" rows="3" maxlength="300" class="ot-textarea" style="width: 100%;" required placeholder="Suratkon goar ni Amang, Inang, parripean dohot huta haroroan"></textarea>
            <small id="yv-claim-family-count" class="ot-field-hint">0/300 karakter</small>
          </div>

          <button id="yv-btn-submit-claim" type="submit" class="ot-btn-primary" style="height: 42px;">
            Tongos Pangidoan Tu Pengurus
          </button>
          <div id="yv-claim-feedback" style="display: none; padding: 10px 14px; border-radius: 10px; font-size: 12.5px; line-height: 1.5;"></div>
        </form>
      </section>
    </div>

    <!-- MODAL HATORANGAN DANGKA OMPU -->
    <div id="ot-branch-modal" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="bm-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 480px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div>
            <span id="bm-order" style="font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: var(--accent-red);">-</span>
            <h3 id="bm-title" class="font-editorial" style="margin: 2px 0 0; font-size: 24px; color: var(--text-main);">-</h3>
          </div>
          <button id="bm-close-x" type="button" aria-label="Tutup modal keterangan cabang" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <p id="bm-summary" style="margin: 0 0 10px; font-size: 13.5px; line-height: 1.65; color: var(--text-secondary);"></p>
        <div style="padding: 12px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border-color); font-size: 12.5px; color: var(--text-muted); line-height: 1.6; margin-bottom: 16px;">
          <strong style="color: var(--text-main); display: block; margin-bottom: 4px;">Hatorangan &amp; Bona Pasogit:</strong>
          <span id="bm-notes"></span>
        </div>
        <div style="display: flex; gap: 10px;">
          <button id="bm-filter-tree" class="ot-btn-primary" type="button" style="flex: 1;">Bereng Dangka di Bagan Tarombo</button>
          <button id="bm-close-btn" class="ot-btn-secondary" type="button">Tutup</button>
        </div>
      </div>
    </div>
  `;


  container.querySelector("#yv-btn-open-tree")?.addEventListener("click", () => {
    const btnTree = document.querySelector(".nav-pill-btn[data-target='view-tree']") as HTMLElement;
    btnTree?.click();
  });

  container.querySelector("#yv-btn-scroll-about")?.addEventListener("click", () => {
    container.querySelector("#sec-about")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  });

  const branchModal = container.querySelector("#ot-branch-modal") as HTMLElement | null;
  let selectedFilterBranch = "";
  let lastFocusedBeforeBranchModal: HTMLElement | null = null;

  const closeBranchModal = () => {
    if (!branchModal?.classList.contains("show")) return;
    branchModal.classList.remove("show");
    branchModal.setAttribute("aria-hidden", "true");
    if (lastFocusedBeforeBranchModal && lastFocusedBeforeBranchModal.isConnected) {
      lastFocusedBeforeBranchModal.focus();
    }
    lastFocusedBeforeBranchModal = null;
  };
  container.querySelector("#bm-close-x")?.addEventListener("click", closeBranchModal);
  container.querySelector("#bm-close-btn")?.addEventListener("click", closeBranchModal);
  branchModal?.addEventListener("click", (e) => {
    if (e.target === branchModal) closeBranchModal();
  });
  branchModal?.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      closeBranchModal();
    } else if (e.key === "Tab") {
      trapFocusInContainer(branchModal, e);
    }
  });

  container.querySelectorAll(".yv-btn-branch-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-branch-key") || "dukit";
      const info = branchDetails[key];
      if (!info) return;
      lastFocusedBeforeBranchModal = document.activeElement as HTMLElement | null;
      selectedFilterBranch = info.filterValue;
      const elOrder = container.querySelector("#bm-order");
      const elTitle = container.querySelector("#bm-title");
      const elSummary = container.querySelector("#bm-summary");
      const elNotes = container.querySelector("#bm-notes");
      if (elOrder) elOrder.textContent = info.order;
      if (elTitle) elTitle.textContent = info.title;
      if (elSummary) elSummary.textContent = info.summary;
      if (elNotes) elNotes.textContent = `${info.bonaPasogit} — ${info.notes}`;
      branchModal?.classList.add("show");
      branchModal?.setAttribute("aria-hidden", "false");
      const bmBox = branchModal?.querySelector(".modal-box-animated");
      animateModalEntrance(bmBox);
      setTimeout(() => (container.querySelector("#bm-close-x") as HTMLElement | null)?.focus(), 40);
    });
  });

  const toggleExpandableCard = (card: Element) => {
    const isOpen = card.classList.toggle("open");
    card.setAttribute("aria-expanded", String(isOpen));
  };

  container.querySelectorAll(".ot-card-expandable").forEach((card) => {
    card.addEventListener("click", () => toggleExpandableCard(card));
    card.addEventListener("keydown", (e) => {
      const keyEvent = e as KeyboardEvent;
      if (keyEvent.key !== "Enter" && keyEvent.key !== " ") return;
      e.preventDefault();
      toggleExpandableCard(card);
    });
  });

  const btnToggleKamus = container.querySelector("#yv-btn-toggle-kamus") as HTMLButtonElement | null;
  btnToggleKamus?.addEventListener("click", () => {
    const cards = Array.from(container.querySelectorAll(".ot-card-expandable"));
    const allOpen = cards.every((c) => c.classList.contains("open"));
    cards.forEach((c) => {
      c.classList.toggle("open", !allOpen);
      c.setAttribute("aria-expanded", String(!allOpen));
    });
    btnToggleKamus.textContent = allOpen ? "Bungka Sude" : "Tutup Sude";
  });

  container.querySelector("#bm-filter-tree")?.addEventListener("click", () => {
    closeBranchModal();
    window.dispatchEvent(new CustomEvent("tarombo:open-branch", { detail: selectedFilterBranch }));
  });

  const galleryTrack = container.querySelector("#yv-gallery-track");
  container.querySelector("#yv-gal-prev")?.addEventListener("click", () => {
    galleryTrack?.scrollBy({ left: -340, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });
  container.querySelector("#yv-gal-next")?.addEventListener("click", () => {
    galleryTrack?.scrollBy({ left: 340, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  let testiIdx = 0;
  const updateTesti = () => {
    const t = testimonials[testiIdx];
    const qEl = container.querySelector("#yv-testi-quote");
    const aEl = container.querySelector("#yv-testi-author");
    const rEl = container.querySelector("#yv-testi-role");
    const cEl = container.querySelector("#yv-testi-counter");
    if (qEl) qEl.textContent = `“${t.quote}”`;
    if (aEl) aEl.textContent = t.author;
    if (rEl) rEl.textContent = t.role;
    if (cEl) cEl.textContent = `${testiIdx + 1} / ${testimonials.length}`;
  };
  container.querySelector("#yv-testi-prev")?.addEventListener("click", () => {
    testiIdx = (testiIdx - 1 + testimonials.length) % testimonials.length;
    updateTesti();
  });
  container.querySelector("#yv-testi-next")?.addEventListener("click", () => {
    testiIdx = (testiIdx + 1) % testimonials.length;
    updateTesti();
  });

  const saveLocalClaimFallback = (fullName: string, branch: string, gen: string, wa: string, family: string) => {
    try {
      const existing = readJsonArrayStorage("tarombo_pending_proposals");
      existing.unshift({
        id: `prop-${Date.now()}`,
        time: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
        name: fullName,
        desc: `[Dangka: ${branch}] [Sundut: ${gen}] [WA: ${wa}] ${family}`,
        proposer: `${fullName} (${wa})`,
        status: "pending",
        type: "edit",
        parentId: "",
        fullName,
        taromboName: fullName,
        generationLevel: Number(gen) || 8,
        spouseInfo: "",
        originVillage: branch
      });
      localStorage.setItem("tarombo_pending_proposals", JSON.stringify(existing));
      window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"));
    } catch {
      // Ignore storage error
    }
  };

  // 14. Lompat Babak & Penanda Baca di 7 Babak Turiturian
  const babakPills = Array.from(container.querySelectorAll<HTMLButtonElement>(".ot-babak-pill"));
  const storyNodes = Array.from(container.querySelectorAll<HTMLElement>(".ot-story-node"));
  babakPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const idx = Number(pill.getAttribute("data-babak") || "0");
      const target = storyNodes[idx];
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        babakPills.forEach((p, i) => p.classList.toggle("active", i === idx));
      }
    });
  });

  const storyScroller = document.querySelector(".ot-main-column");
  if (storyScroller) {
    let scrollRaf = 0;
    const onStoryScroll = () => {
      if (scrollRaf || storyNodes.length === 0) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const mid = window.innerHeight * 0.42;
        let activeIdx = 0;
        for (let idx = 0; idx < storyNodes.length; idx++) {
          const rect = storyNodes[idx].getBoundingClientRect();
          if (rect.top <= mid) activeIdx = idx;
        }
        babakPills.forEach((p, i) => p.classList.toggle("active", i === activeIdx));
      });
    };
    storyScroller.addEventListener("scroll", onStoryScroll, { passive: true });
    historyScrollCleanups.set(containerId, () => {
      storyScroller.removeEventListener("scroll", onStoryScroll);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    });
  }

  // 15. Validasi Real-Time Form Pangidoan
  const waInput = container.querySelector("#yv-claim-wa") as HTMLInputElement | null;
  const waHint = container.querySelector("#yv-claim-wa-hint") as HTMLElement | null;
  waInput?.addEventListener("input", () => {
    const digits = waInput.value.replace(/\D/g, "");
    if (!digits) {
      if (waHint) {
        waHint.textContent = t("Format: 0812xxxxxxxx manang 62812xxxxxxxx", "Format: 0812xxxxxxxx atau 62812xxxxxxxx");
        waHint.className = "ot-field-hint";
      }
      return;
    }
    const ok = /^(08|628)\d{7,12}$/.test(digits);
    if (waHint) {
      waHint.textContent = ok
        ? t("Nomor WhatsApp sintong ✓", "Nomor WhatsApp valid ✓")
        : t("Suratkon nomor WA na aktif (08... manang 628..., 9–14 digit)", "Masukkan nomor WA aktif (08... atau 628..., 9–14 digit)");
      waHint.className = `ot-field-hint ${ok ? "is-valid" : "is-invalid"}`;
    }
  });

  const famInput = container.querySelector("#yv-claim-family") as HTMLTextAreaElement | null;
  const famCount = container.querySelector("#yv-claim-family-count") as HTMLElement | null;
  famInput?.addEventListener("input", () => {
    if (famCount) {
      const len = famInput.value.length;
      famCount.textContent = `${len}/300 karakter`;
      famCount.className = `ot-field-hint ${len >= 12 ? "is-valid" : ""}`;
    }
  });

  const claimForm = container.querySelector("#yv-form-submit-claim") as HTMLFormElement | null;
  claimForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fullName = (container.querySelector("#yv-claim-name") as HTMLInputElement).value.trim();
    const branch = (container.querySelector("#yv-claim-branch") as HTMLSelectElement).value;
    const gen = (container.querySelector("#yv-claim-gen") as HTMLInputElement).value;
    const wa = (container.querySelector("#yv-claim-wa") as HTMLInputElement).value.trim();
    const family = (container.querySelector("#yv-claim-family") as HTMLTextAreaElement).value.trim();
    const btn = container.querySelector("#yv-btn-submit-claim") as HTMLButtonElement | null;

    if (btn) {
      btn.disabled = true;
      btn.textContent = "Manongos pangidoan...";
    }

    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/claims`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeaders() },
        body: JSON.stringify({
          proposedName: fullName,
          reason: `[Dangka: ${branch}] [Sundut: ${gen}] [WA: ${wa}] ${family}`
        })
      }, 2000);

      const feedbackEl = container.querySelector("#yv-claim-feedback") as HTMLElement | null;
      const showInlineFeedback = (msg: string, isSuccess: boolean) => {
        if (!feedbackEl) return;
        feedbackEl.style.display = "block";
        feedbackEl.style.background = isSuccess ? "rgba(45, 106, 79, 0.12)" : "rgba(198, 155, 82, 0.14)";
        feedbackEl.style.border = `1px solid ${isSuccess ? "rgba(45, 106, 79, 0.35)" : "rgba(198, 155, 82, 0.4)"}`;
        feedbackEl.style.color = isSuccess ? "var(--accent-emerald)" : "var(--text-main)";
        feedbackEl.textContent = msg;
      };

      if (res.ok) {
        window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"));
        const msg = "Mauliate! Nunga ditongos pangidoan paturehon data tu pengurus.";
        showToast(msg, "success");
        showInlineFeedback(msg, true);
        claimForm.reset();
      } else {
        saveLocalClaimFallback(fullName, branch, gen, wa, family);
        const msg = "Nunga dicatat pangidoan di perangkat on. Bongot tu akun molo server aktif.";
        showToast(msg, "info");
        showInlineFeedback(msg, false);
        claimForm.reset();
      }
    } catch {
      saveLocalClaimFallback(fullName, branch, gen, wa, family);
      const feedbackEl = container.querySelector("#yv-claim-feedback") as HTMLElement | null;
      if (feedbackEl) {
        feedbackEl.style.display = "block";
        feedbackEl.style.background = "rgba(198, 155, 82, 0.14)";
        feedbackEl.style.border = "1px solid rgba(198, 155, 82, 0.4)";
        feedbackEl.style.color = "var(--text-main)";
        feedbackEl.textContent = "Nunga disimpan sementara pangidoan di perangkat on.";
      }
      showToast("Nunga disimpan sementara pangidoan di perangkat on.", "info");
      claimForm.reset();
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Tongos Pangidoan Tu Pengurus";
      }
    }
  });

  const scrollerEl = document.querySelector(".ot-main-column");

  const ctx = gsap.context(() => {

    const reducedMotion = prefersReducedMotion();

    if (!reducedMotion) {
      gsap.from(".yv-hero", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        force3D: true,
        ease: "power2.out",
        clearProps: "transform"
      });
    }

    container.querySelectorAll(".yv-counter").forEach((el) => {
      const target = parseInt(el.getAttribute("data-target") || "0", 10);
      if (reducedMotion) {
        el.textContent = String(target).padStart(2, "0");
        return;
      }
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 0.9,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val)).padStart(2, "0");
        }
      });
    });

    if (scrollerEl && !reducedMotion) {
      gsap.to(".yv-parallax-media", {
        y: -14,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: ".yv-hero",
          scroller: scrollerEl,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.utils.toArray<HTMLElement>(".yv-section").forEach((sec) => {
        gsap.from(sec, {
          y: 16,
          opacity: 0,
          duration: 0.4,
          force3D: true,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sec,
            scroller: scrollerEl,
            start: "top 88%",
            once: true
          }
        });
      });
    }

    bindPerspectiveTilt(container, ".ot-card-tilt");
    animateGorgaPaths(container);
  }, container);

  historyGsapContexts.set(containerId, ctx);
}
