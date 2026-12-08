import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Logo from '../components/Logo'
import Footer from '../components/Footer'

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="legal-header">
        <div className="container legal-header-inner">
          <Logo compact />
          <Link className="legal-back" to="/"><ArrowLeft size={16} /> Vissza a főoldalra</Link>
        </div>
      </header>
      <main className="legal-main">
        <div className="container legal-content">
          <span className="eyebrow">Nyéki Ágnes · Tájékoztató</span>
          <h1>{title}</h1>
          <p className="legal-alert">Közzététel előtt töltsd ki a szögletes zárójelben maradó hivatalos adatokat. Ezután kérj jogi vagy adatvédelmi szakértői ellenőrzést.</p>
          {children}
          <p className="legal-updated">Utolsó frissítés: 2026. december 6.</p>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function PrivacyPage() {
  return (
    <LegalLayout title="Adatkezelési tájékoztató">
      <p><strong>Hatályos:</strong> 2026. december [NAP]. napjától</p>
      <p>Jelen adatkezelési tájékoztató célja, hogy az Európai Parlament és a Tanács (EU) 2016/679 rendelete (GDPR), valamint az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (Infotv.) előírásainak megfelelően közérthető tájékoztatást nyújtson a https://agnesnyeki.dev weboldal látogatói és az érdeklődők személyes adatainak kezeléséről.</p>

      <h2>1. Az Adatkezelő adatai</h2>
      <dl className="imprint-list">
        <div><dt>Név</dt><dd>[HIVATALOS NÉV, pl. Nyéki-Csutár Ágnes e.v.]</dd></div>
        <div><dt>Székhely</dt><dd>[IRÁNYÍTÓSZÁM, TELEPÜLÉS, UTCA, HÁZSZÁM]</dd></div>
        <div><dt>Egyéni vállalkozói nyilvántartási szám</dt><dd>[NYILVÁNTARTÁSI SZÁM]</dd></div>
        <div><dt>Adószám</dt><dd>[11 SZÁMJEGYŰ ADÓSZÁM]</dd></div>
        <div><dt>E-mail</dt><dd>[HIVATALOS ÜZLETI E-MAIL CÍM]</dd></div>
        <div><dt>Telefonszám</dt><dd>[TELEFONSZÁM]</dd></div>
      </dl>
      <p>Az Adatkezelő a GDPR 37. cikke alapján nem köteles adatvédelmi tisztviselő kinevezésére.</p>

      <h2>2. Az egyes adatkezelési folyamatok</h2>

      <h3>2.1. Kapcsolatfelvétel és ajánlatkérés</h3>
      <h4>Weboldal űrlap és közvetlen e-mail</h4>
      <p><strong>Az adatkezelés célja:</strong> Az érdeklődők megkereséseinek megválaszolása, egyedi ajánlatok előkészítése és a szolgáltatásokkal kapcsolatos egyeztetés.</p>
      <p><strong>Kezelt adatok köre:</strong> Név, e-mail-cím, választott szolgáltatási kategória, valamint az üzenetben önkéntesen megadott további adatok.</p>
      <p><strong>Az adatkezelés jogalapja:</strong> Az érintett önkéntes hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont), illetve szerződéskötést megelőző lépések megtétele az érintett kérésére (GDPR 6. cikk (1) bekezdés b) pont).</p>
      <p><strong>Adatmegőrzési idő:</strong> Az egyeztetés lezárásáig, amennyiben pedig nem jön létre szerződéses jogviszony, legfeljebb 12 hónapig (kivéve, ha az érintett korábban kéri az adatok törlését).</p>

      <h3>2.2. Online konzultációs időpontfoglalás</h3>
      <p><strong>Az adatkezelés célja:</strong> A 15 perces ingyenes helyzetfelmérő beszélgetések időpontjának lefoglalása és naptári egyeztetése.</p>
      <p><strong>Kezelt adatok köre:</strong> Név, e-mail-cím, a lefoglalt időpont adatai, valamint az opcionális megjegyzés mezőben megadott információk.</p>
      <p><strong>Az adatkezelés jogalapja:</strong> Szerződéskötést megelőző lépések megtétele az érintett kérésére (GDPR 6. cikk (1) bekezdés b) pont).</p>
      <p><strong>Adatmegőrzési idő:</strong> A konzultáció lezajlását követő 6 hónapig, szerződéskötés esetén a szerződéses jogviszony fennállásáig.</p>

      <h3>2.3. Jamie AI asszisztens használata</h3>
      <p><strong>Az adatkezelés célja:</strong> A weboldal látogatóinak azonnali tájékoztatása a szolgáltatásokról, a gyakori kérdések megválaszolása és az érdeklődők igényeinek előszűrése.</p>
      <p><strong>Kezelt adatok köre:</strong> A chatablakba beírt üzenetek szövege, a válaszok tartalma, valamint a beszélgetés technikai munkamenet-azonosítója.</p>
      <p><strong>Az adatkezelés jogalapja:</strong> Az érintett önkéntes hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont), amelyet a chatbeszélgetés megkezdésével és az üzenet elküldésével ad meg.</p>
      <p><strong>Kiemelt adatbiztonsági figyelmeztetés:</strong> A chatablakba ne írjon be különleges személyes adatot (például egészségügyi adatot), bankkártyaadatot, jelszót vagy üzleti titkot.</p>
      <p><strong>Adatmegőrzési idő:</strong> A munkamenet lezárásáig, illetve technikai hibakeresési és minőségbiztosítási célból legfeljebb [MEGŐRZÉSI IDŐ, PL. 30 NAP]ig.</p>

      <h3>2.4. Szerződéskötés és számlázás</h3>
      <p><strong>Az adatkezelés célja:</strong> A megbízási szerződés teljesítése, kapcsolattartás és a számviteli jogszabályoknak megfelelő számlakiállítás.</p>
      <p><strong>Kezelt adatok köre:</strong> Név / cégnév, számlázási cím, adószám, kapcsolattartási e-mail-cím, telefonszám és a teljesített szolgáltatás adatai.</p>
      <p><strong>Az adatkezelés jogalapja:</strong> Szerződés teljesítése (GDPR 6. cikk (1) bekezdés b) pont), valamint jogi kötelezettség teljesítése (GDPR 6. cikk (1) bekezdés c) pont; a számvitelről szóló 2000. évi C. törvény 169. §-a alapján.</p>
      <p><strong>Adatmegőrzési idő:</strong> A kiállított számviteli bizonylatokat az Adatkezelő a jogszabályi előírás alapján 8 évig köteles megőrizni.</p>

      <h2>3. Adatfeldolgozók és nemzetközi adattovábbítás</h2>
      <p>Az Adatkezelő a weboldal működtetéséhez és a szolgáltatások nyújtásához az alábbi adatfeldolgozókat veszi igénybe.</p>
      <table className="legal-table">
        <thead><tr><th>Szolgáltató</th><th>Székhely / ország</th><th>Feladat</th></tr></thead>
        <tbody>
          <tr><td>Vercel Inc.</td><td>440 N Barranca Ave #4133, Covina, CA 91723, Egyesült Államok</td><td>Weboldal tárhelyszolgáltatása és kiszolgálása</td></tr>
          <tr><td>Render Services, Inc.</td><td>525 Brannan St Ste 300, San Francisco, CA 94107, Egyesült Államok</td><td>Háttérrendszer és backend API futtatása</td></tr>
          <tr><td>Google Ireland Limited / Google LLC</td><td>Írország / Egyesült Államok</td><td>Gemini API és betűtípus-szolgáltatás Jamie és a weboldal működéséhez</td></tr>
          <tr><td>Plus Five Five, Inc. (Resend)</td><td>2261 Market Street #5039, San Francisco, CA 94114, Egyesült Államok</td><td>Kapcsolatfelvételi és rendszerüzenetek e-mailes továbbítása</td></tr>
          <tr><td>[VÁLASZTOTT IDŐPONTFOGLALÓ SZOLGÁLTATÓ]</td><td>[SZOLGÁLTATÓ USA-SZÉKHELYE]</td><td>Online konzultációs időpontfoglalás</td></tr>
          <tr><td>[VÁLASZTOTT SZÁMLÁZÓ SZOLGÁLTATÓ]</td><td>[MAGYARORSZÁG – SZOLGÁLTATÓ ADATAI]</td><td>Elektronikus számlázás</td></tr>
          <tr><td>[KÖNYVELŐ NEVE / CÉGNEVE]</td><td>[KÖNYVELŐ SZÉKHELYE]</td><td>Könyvelési és adóügyi feladatok</td></tr>
        </tbody>
      </table>
      <p><strong>Harmadik országba történő adattovábbítás:</strong> Az amerikai székhelyű adatfeldolgozók esetében az adattovábbítás az Európai Bizottság megfelelőségi határozatán (EU–USA adatvédelmi keretrendszer / Data Privacy Framework) vagy az általános szerződési feltételeken (SCC) alapulhat. A konkrét jogalapot az egyes szolgáltatók szerződéses adatai alapján kell élesítés előtt véglegesíteni.</p>

      <h2>4. Sütik és helyi tárolás</h2>
      <p>A weboldal jelenleg nem alkalmaz harmadik féltől származó marketing- vagy viselkedéskövető sütiket. A kívánt technikai tárhelyszolgáltatói és munkamenet-megoldásokat élesítés előtt külön kell dokumentálni. A Google betűtípusok külső szerverről is betöltődhetnek, ezért a szerverkapcsolat során technikai információk – például az IP-cím – átadásra kerülhetnek.</p>

      <h2>5. Az érintettek jogai és jogorvoslat</h2>
      <ul className="legal-list">
        <li><strong>Tájékoztatáshoz és hozzáféréshez való jog:</strong> Kérhet visszajelzést arról, hogy személyes adatainak kezelése folyamatban van-e, és hozzáférést kérhet a kezelt adatokhoz.</li>
        <li><strong>Helyesbítéshez való jog:</strong> Kérheti a pontatlan személyes adatok helyesbítését vagy a hiányos adatok kiegészítését.</li>
        <li><strong>Törléshez való jog:</strong> Kérheti személyes adatai törlését, kivéve, ha jogi kötelezettség – például számviteli bizonylat megőrzése – a megőrzést előírja.</li>
        <li><strong>Az adatkezelés korlátozásának joga:</strong> Kérheti az adatkezelés korlátozását a GDPR 18. cikkében meghatározott esetekben.</li>
        <li><strong>Adathordozhatóság:</strong> Kérheti az általa rendelkezésre bocsátott adatok tagolt, széles körben használt, géppel olvasható formában történő átadását.</li>
        <li><strong>Hozzájárulás visszavonása:</strong> Hozzájáruláson alapuló adatkezelés esetén a hozzájárulását bármikor, indokolás nélkül visszavonhatja az alábbi adatkezelői elérhetőségen.</li>
      </ul>
      <p>Az Adatkezelő a megkereséseket indokolatlan késedelem nélkül, de legfeljebb a kérelem beérkezésétől számított 1 hónapon belül megválaszolja.</p>
      <h3>Jogorvoslati lehetőségek</h3>
      <p>Panaszt a felügyeleti hatóságnál tehet:</p>
      <dl className="imprint-list">
        <div><dt>Hatóság</dt><dd>Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)</dd></div>
        <div><dt>Székhely</dt><dd>1055 Budapest, Falk Miksa utca 9-11.</dd></div>
        <div><dt>Levelezési cím</dt><dd>1363 Budapest, Pf. 9.</dd></div>
        <div><dt>E-mail</dt><dd>ugyfelszolgalat@naih.hu</dd></div>
        <div><dt>Weboldal</dt><dd>https://www.naih.hu</dd></div>
      </dl>
      <p>Jogorvoslatért a lakóhelye vagy tartózkodási helye szerint illetékes törvényszékhez is fordulhat.</p>
    </LegalLayout>
  )
}

export function ImprintPage() {
  return (
    <LegalLayout title="Impresszum">
      <p>Az alábbi szöveg a 2001. évi CVIII. törvény (az elektronikus kereskedelmi szolgáltatások, valamint az információs társadalommal összefüggő szolgáltatások egyes kérdéseiről) 4. §-ában előírt kötelező elemeket tartalmazza. A szögletes zárójelben lévő részeket az egyéni vállalkozói nyilvántartás adatai alapján kell kitölteni.</p>

      <h2>Szolgáltató adatai</h2>
      <dl className="imprint-list">
        <div><dt>Név</dt><dd>[HIVATALOS NÉV, pl. Nyéki-Csutár Ágnes e.v.]</dd></div>
        <div><dt>Székhely</dt><dd>[IRÁNYÍTÓSZÁM, TELEPÜLÉS, UTCA, HÁZSZÁM]</dd></div>
        <div><dt>Levelezési cím</dt><dd>[HA ELTÉR A SZÉKHELYTŐL, EGYÉBKÉNT MEGEGYEZIK]</dd></div>
        <div><dt>Nyilvántartásba vevő hatóság</dt><dd>Nemzeti Adó- és Vámhivatal (NAV)</dd></div>
        <div><dt>Egyéni vállalkozói nyilvántartási szám</dt><dd>[NYILVÁNTARTÁSI SZÁM]</dd></div>
        <div><dt>Adószám</dt><dd>[11 SZÁMJEGYŰ ADÓSZÁM]</dd></div>
        <div><dt>Kamarai nyilvántartási szám</dt><dd>[KAMARAI REGISZTRÁCIÓS SZÁM – PL. BORSOD-ABAÚJ-ZEMPLÉN VÁRMEGYEI IPARKAMARA]</dd></div>
        <div><dt>E-mail</dt><dd>[HIVATALOS ÜZLETI E-MAIL CÍM]</dd></div>
        <div><dt>Telefonszám</dt><dd>[TELEFONSZÁM]</dd></div>
        <div><dt>Weboldal</dt><dd>https://agnesnyeki.dev</dd></div>
      </dl>

      <h2>Tárhely- és infrastruktúra-szolgáltatók adatai</h2>
      <dl className="imprint-list">
        <div><dt>Frontend tárhelyszolgáltató</dt><dd>Vercel Inc.<br />440 N Barranca Ave #4133, Covina, CA 91723, Amerikai Egyesült Államok<br />privacy@vercel.com<br />https://vercel.com</dd></div>
        <div><dt>Backend szerver- és API-szolgáltató</dt><dd>Render Services, Inc.<br />525 Brannan St Ste 300, San Francisco, CA 94107, Amerikai Egyesült Államok<br />privacy@render.com<br />https://render.com</dd></div>
        <div><dt>Domain regisztrátor</dt><dd>[DOMAIN REGISZTRÁTOR NEVE, SZÉKHELYE, E-MAIL CÍME]</dd></div>
      </dl>

      <h2>Szerzői jog</h2>
      <p>A weboldalon megjelenő szövegek, grafikai elemek és egyéb tartalmak szerzői jogi védelem alatt állhatnak. Felhasználásuk kizárólag a jogosult előzetes engedélyével lehetséges.</p>
    </LegalLayout>
  )
}
