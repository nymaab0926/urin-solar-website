# Урин Солар Энержи ХХК

`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` дарааллаар шалгана. HTML файлууд `dist/` дотор үүснэ. Vercel төсөл дээр `api/order.mjs` нь захиалга бүртгэх серверийн функц.

## Каталог болон зураг

- `src/catalog.mjs` нь 2026-12-15-ны жагсаалтын 15 багц, дан бараа, нэгж үнэ, тоо ширхэг, суурилуулалтын баримжаа үнийг агуулна. Нэмэлт батерейг тухайн багцын нэгж үнээр, багц тус бүрд сонгосон тоогоор тооцно.
- `public/images/logo.png` нь өгсөн логог сайтын өнгөнд тохируулсан хувилбар. Эх зураг байхгүй үед нэртэй дүрслэл харуулна. Дараах нэрээр JPEG оруулаад дахин build хийхэд WebP хувилбарууд үүснэ.
  - `hero.jpg`, `office.jpg`, `projects-1.jpg` … `projects-6.jpg`
  - `longi-650w.jpg`, `mount-tianhou.jpg`, `heater-brick.jpg`, `heating-2.jpg`
  - `inverter-urayzero.jpg`, `inverter-sungrow.jpg`, `inverter-solis.jpg`, `inverter-deye.jpg`
  - `battery-dyness-5kwh.jpg`, `battery-dyness-16kwh.jpg`, `battery-dyness-14-3kwh.jpg`, `battery-dyness-140kwh.jpg`, `battery-urayzero-16kwh.jpg`, `battery-sungrow-16kwh.jpg`
  - `sbdu100.jpg`, `sbdu200.jpg`
- `src/forms.mjs` доторх гэрээний эхийг батлагдсан нөхцөлөөр солино. Одоогийн зөвшөөрөл зөвхөн хүсэлтэд хамаарна. Гэрээг оффис дээр байгуулна.

## Manual steps

1. **erxes → Settings → Developer → App tokens** хэсэгт Урин Соларын байгууллагад харьяалагдах, харилцагч үүсгэх `contactsCreate` эрхтэй аппын түлхүүр бэлдэнэ.
2. **Vercel → urin-solar-website → Settings → Environment Variables** хэсэгт тухайн байгууллагын HTTPS API хаягийг `ERXES_API_URL`, түлхүүрийг `ERXES_APP_TOKEN` нэрээр зөвхөн серверийн орчинд тохируулна. Preview болон үндсэн орчны тохиргоог тусад нь хадгалж, тохируулсны дараа дахин байршуулна.
3. **erxes → Contacts → Leads** хэсэгт туршилтын хүсэлт бүрийн код, утас, `Шинэ` төлөв, сонголт, бараа, дүнг тулгана. `customersAdd` нь нэг хүсэлтэд нэг лийд үүсгэнэ. Утасны жагсаалт болон тайлбарт дугаар хадгалагдана. Борлуулалтын тусдаа урсгал ашиглавал **Sales → Settings → Deals → Boards and pipelines** дотор тохируулна.
4. **Meta Business Suite → Inbox → Messenger** хэсэгт хуудсаар шинэ зурвас авах боломж, хариуцагчийг шалгана. Сайт Мессенжерийн шууд холбоос ашиглана.
5. Домэйн батлагдвал **Vercel → Settings → Domains** хэсэгт нэмж DNS бүртгэлийг тохируулна.
