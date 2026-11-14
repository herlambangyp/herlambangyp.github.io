const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pyodide-DAKLFCIP.js","./rolldown-runtime-pP25SEvz.js","./preload-helper-DclECHGd.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-DclECHGd.js";var t,n=document.getElementById(`iconLoading`);async function r(r=()=>{}){let i=(e,t=`loading`)=>{r({message:e,type:t})},a;n.innerHTML=`<span class="loading loading-spinner loading-sm"></span>`;try{let n,{loadPyodide:r}=await e(async()=>{let{loadPyodide:e}=await import(`./pyodide-DAKLFCIP.js`);return{loadPyodide:e}},__vite__mapDeps([0,1,2]),import.meta.url);return i(`Membuat Sistem Virtual Python...`),t=await r({indexURL:new URL(`pyodide/`,document.baseURI).href}),i(`Memuat package Pillow...`),n=new URL(`./python/wheel/pillow-11.3.0.whl`,document.baseURI).href,await t.loadPackage(n),i(`Memuat engine PDF...`),n=new URL(`./python/wheel/pymupdf-1.27.2.3.whl`,document.baseURI).href,await t.loadPackage(n),i(`Memuat Converter Python...`),a=await(await fetch(`./python/converter.py`)).text(),t.FS.writeFile(`/home/pyodide/converter.py`,a),t.runPython(`import converter`),i(`Sistem Virtual Python ${t.runPython(`import sys; f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}"`)} berhasil dimuat`,`success`),t}catch(e){throw console.error(`Gagal memuat Python:`,e),i(e.message,`error`),e}}async function i(e){window.addEventListener(`pdf-convert`,async t=>{let{files:n,options:r}=t.detail,i=[];try{window.dispatchEvent(new Event(`pdf-conversion-start`)),e.FS.mkdirTree(`/input`),e.FS.mkdirTree(`/output`);for(let[t,a]of n.entries()){let n=[],o=`/input/${a.name.replace(/[^a-zA-Z0-9._-]/g,`_`)}`,s=`/output/file-${t}`,c=new Uint8Array(await a.arrayBuffer());e.FS.writeFile(o,c);let l=(e,t,n)=>{window.dispatchEvent(new CustomEvent(`pdf-conversion-progress`,{detail:{current:e,total:t,label:`${a.name} — ${n}`}}))},u;try{e.globals.set(`pdf_input_path`,o),e.globals.set(`pdf_output_dir`,s),e.globals.set(`dpi_value`,r.dpi),e.globals.set(`quality_value`,r.quality),e.globals.set(`progress_callback`,l),e.globals.set(`format_output`,r.format),u=await e.runPythonAsync(`
await converter.convert_pdf(
    pdf_input_path,
    pdf_output_dir,
    dpi_value,
    quality_value,
    progress_callback,
    format_output
)
                    `);let t=u?.toJs?u.toJs():u;for(let i of t){let t=e.FS.readFile(i),a=new Blob([t],{type:{webp:`image/webp`,png:`image/png`,jpeg:`image/jpeg`,jpg:`image/jpg`}[r.format]});n.push({name:i.split(`/`).pop(),size:a.size,url:URL.createObjectURL(a)})}i.push({name:a.name,pages:n})}finally{u?.destroy?.();try{e.FS.unlink(o)}catch{}e.globals.set(`cleanup_dir`,s),e.runPython(`
import shutil
shutil.rmtree(cleanup_dir, ignore_errors=True)
                    `)}}window.dispatchEvent(new CustomEvent(`pdf-conversion-complete`,{detail:{results:i}}))}catch(e){console.error(`Konversi gagal:`,e),i.forEach(e=>{URL.revokeObjectURL(e.url)}),window.dispatchEvent(new CustomEvent(`pdf-conversion-error`,{detail:{message:e.message}}))}})}async function a(e,t,n=!1){let r=await fetch(t);if(!r.ok)throw Error(`Gagal memuat komponen: ${t}`);try{let t=await r.text();if(n==1){document.querySelectorAll(e).forEach(e=>{e.innerHTML=t});return}e.innerHTML=t}catch(e){console.log(`eror di element `,t,` | Eror:
`,e)}}var o=e=>document.querySelector(e);await Promise.all([a(o(`#deskripsi`),`./component/section/deskripsi.html`),a(o(`#sectionInput`),`./component/section/sectionInput.html`),a(o(`#sectionOutput`),`./component/section/sectionOutput.html`),a(o(`#FAQ`),`./component/FAQ.html`),a(o(`#header`),`./component/header.html`),a(o(`#footer`),`./component/footer.html`)]),await a(`[selectFileUmum]`,`./component/general/optionFile.html`,!0);var s=o(`#pdfInput`),c=o(`#dropzone`),l=o(`#fileList`),u=o(`#emptyFiles`),d=o(`#clearFiles`),f=o(`#convertButton`),p=o(`#dpiInput`),m=o(`#qualityInput`);o(`#formatInput`);var h=o(`#formatOutput`),g=o(`#themeToggle`),_=o(`#themeIcon`),v=o(`#toast`),y=o(`#toastMessage`),b=o(`#pythonStatus`),x=o(`#pythonStatusText`),S=o(`#iconLoading`),C=!1,w,T=[],E=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#039;`})[e]);S.textContent=`✖`,x.textContent=`<b>ERROR: NodeJs Tewas Mengenaskan oleh CORS policy</b><br>Untuk mempreview web ini diperlukan development server yang sesuai. <b>Membuka file html langsung akan dicegat oleh keamanan browser CORS policy</b>. Akibatnya seluruh upaya fetch js akan "dibunuh secara brutal"`;var D=e=>e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(2)} MB`,O=(e,t=14)=>{let n=e.lastIndexOf(`.`),r=n===-1?``:e.slice(n),i=n===-1?e:e.slice(0,n),a=i.match(/-HALAMAN_\d+$/i),o=a?a[0]:``,s=a?i.slice(0,-o.length):i;return s.length<=t?e:`${s.slice(0,t)}...${o}${r}`},k=e=>{y.textContent=e,v.classList.remove(`hidden`),clearTimeout(k.timer),k.timer=setTimeout(()=>v.classList.add(`hidden`),3200)},A=()=>{l.innerHTML=T.length?T.map((e,t)=>`
        <div class="file-row">
          <div class="file-icon text-sm font-bold bg-primary/10">
            PDF
          </div>

          <div class="min-w-0 flex-1">
            <div class="file-name text-sm font-medium" title="${e.name}">
              <span class="lg:hidden">${O(e.name)}</span>
              <span class="hidden md:inline">${e.name}</span>
            </div>

            <div class="mt-0.5 text-xs text-base-content/50">
              ${D(e.size)}
            </div>
          </div>

          <button
            class="btn btn-ghost btn-sm btn-square text-base-content/45"
            type="button"
            aria-label="Hapus ${e.name}"
            data-index="${t}"
          >
            ×
          </button>
        </div>
      `).join(``):u.outerHTML,d.disabled=T.length===0,f.disabled=T.length===0||!C,l.onclick=e=>{let t=e.target.closest(`[data-index]`);t&&(T.splice(Number(t.dataset.index),1),A())}},j=e=>{let t=Array.from(e),n=t.filter(e=>e.type===`application/pdf`||e.name.toLowerCase().endsWith(`.pdf`));n.length!==t.length&&k(`Hanya file PDF yang dapat ditambahkan.`),n.forEach(e=>{T.some(t=>t.name===e.name&&t.size===e.size&&t.lastModified===e.lastModified)||T.push(e)}),A()};s.onchange=e=>{j(e.target.files),s.value=``},d.onclick=e=>{T=[],A()},[`dragenter`,`dragover`].forEach(e=>{c.addEventListener(e,e=>{e.preventDefault(),c.classList.add(`is-dragging`)})}),[`dragleave`,`drop`].forEach(e=>{c.addEventListener(e,e=>{e.preventDefault(),c.classList.remove(`is-dragging`)})}),c.addEventListener(`drop`,e=>j(e.dataTransfer.files)),p.oninput=e=>{o(`#dpiValue`).value=`${p.value}`},o(`#dpiValue`).oninput=e=>{p.value=`${o(`#dpiValue`).value}`,(o(`#dpiValue`).value<72||o(`#dpiValue`).value>300)&&k(`DPI Tidak boleh kurang dari 72 atau lebih dari 300`),console.log(`DPI Input value = `,o(`#dpiValue`).value)},m.oninput=e=>{o(`#qualityValue`).value=`${m.value}`},o(`#qualityValue`).oninput=e=>{m.value=`${o(`#qualityValue`).value}`};var M=e=>{document.documentElement.dataset.theme=e,localStorage.setItem(`pdf-converter-theme`,e),_.innerHTML=e===`dark`?`<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/>`:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>`};M(localStorage.getItem(`pdf-converter-theme`)===`dark`?`dark`:`light`),g.addEventListener(`click`,()=>{M(document.documentElement.dataset.theme===`dark`?`light`:`dark`)});var N=e=>{let t=o(`#results`);if(!e.length){t.className=`rounded-xl border border-base-300 border-dashed px-4 py-8 text-center text-sm text-base-content/45`,t.innerHTML=`Belum ada hasil konversi.`,o(`#resultCount`).textContent=`0 File`;return}t.className=`space-y-3`;let n=e.reduce((e,t)=>e+t.pages.length,0);t.innerHTML=e.map(e=>`
    <details class="collapse collapse-arrow bg-transparent border-0">

      <summary class="px-0 py-2 collapse-title font-semibold after:inset-s-0 after:inset-e-auto ps-5">
        <span class="lg:hidden">${E(O(e.name))}</span>
        <span class="hidden md:inline">${e.name}</span>
      </summary>

      <div class="px-0 py-1 collapse-content text-sm z-1">

        ${e.pages.map(e=>`
          <div class="result-row">

            <div class="min-w-0">
              <div class="file-name text-sm text-base-content/75">
                <span class="lg:hidden">${E(O(e.name,6))}</span>
                <span class="hidden lg:inline">${E(e.name)}</span>
              </div>

              <div class="mt-0.5 text-xs text-base-content/50">
                ${D(e.size)}
              </div>
            </div>

            <a
              class="btn btn-outline btn-primary btn-sm"
              href="${e.url}"
              download="${E(e.name)}"
            >
              Unduh
            </a>

          </div>
        `).join(``)}

      </div>
    </details>
  `).join(``),o(`#resultCount`).textContent=`${e.length} PDF • ${n} Halaman`};f.addEventListener(`click`,()=>{T.length&&(console.log(`Output = `,h.value),window.dispatchEvent(new CustomEvent(`pdf-convert`,{detail:{files:[...T],options:{dpi:Number(p.value),quality:Number(m.value),format:h.value}}})),k(`Permintaan konversi dikirim ke bridge Python.`))}),window.addEventListener(`pdf-conversion-start`,()=>{f.disabled=!0,f.textContent=`Memproses...`,o(`#progressWrap`).classList.remove(`hidden`),o(`#progressBar`).value=0}),window.addEventListener(`pdf-conversion-progress`,e=>{let{current:t=0,total:n=0,label:r=`Memproses...`}=e.detail||{},i=n?Math.round(t/n*100):0;o(`#progressLabel`).textContent=r,o(`#progressBar`).value=i,o(`#progressValue`).textContent=`${i}%`}),window.addEventListener(`pdf-conversion-complete`,e=>{N(e.detail?.results||[]),o(`#progressWrap`).classList.add(`hidden`),f.disabled=T.length===0,f.textContent=`Mulai konversi`,k(`Konversi selesai.`)}),window.addEventListener(`pdf-conversion-error`,e=>{o(`#progressWrap`).classList.add(`hidden`),f.disabled=T.length===0,f.textContent=`Mulai konversi`,k(e.detail?.message||`Terjadi kesalahan saat konversi.`)});async function P(){let e={info:`alert alert-info mb-3`,loading:`alert alert-info mb-3`,error:`alert alert-error mb-3`,success:`alert alert-success mb-3`,warning:`alert alert-warning mb-3`,neutral:`alert alert-neutral mb-3`};b.className=e.info;try{w=await r(({message:t,type:n})=>{x.textContent=t,b.className=e[n]}),i(w),S.innerHTML=`
      <div class="text-success-content w-fit h-fit">
        <svg class="w-6 rounded-[50%] stroke-3 stroke-success-content" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle class="checkmark__circle" cx="26" cy="26" r="23" fill="none" />
          <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
        </svg>
      </div>`,C=!0,A()}catch{C=!1,A()}}A(),N([]),P();