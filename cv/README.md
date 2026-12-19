# CV builder

One content file, one command, a tailored PDF for every role.

| File | What it is |
| --- | --- |
| `cv-data.js` | **All CV content.** The only file you normally edit. |
| `template.html` | Layout and styling, shared by every role. |
| `build.mjs` | Turns each role into a PDF in `out/`. |
| `out/` | The finished PDFs. |

## Make the PDFs

From the `pila-portfolio` folder:

```bash
node cv/build.mjs
```

Only one or two roles:

```bash
node cv/build.mjs frontend data-analyst
```

Role names: `product-manager`, `product-owner`, `business-analyst`, `data-analyst`,
`fullstack`, `ai-engineer`, `frontend`, `web-developer`, `assistant-manager`.

**HR-standard CV** (Cambodia style: photo, personal information, main points only) is a separate
file, `hr-standard.html`. Edit its text directly, then run `node cv/build.mjs hr`. It is saved as
`out/San-Pila-CV.pdf`.

**Editable Word files:** `node cv/build-docx.mjs` makes `out/San-Pila-CV.docx` (HR) and
`out/San-Pila-CV-Product-Owner.docx`. Add names to choose others, e.g. `node cv/build-docx.mjs hr frontend`.
Open them in Google Docs, Microsoft Word or LibreOffice (TextEdit shows the layout wrongly).

To preview a role in a browser, open `template.html?role=frontend` (any role name).

## Common changes

**Edit a sentence:** find it in `cv-data.js`, change the text, run the build.

**Add a bullet:** copy a line like this into the right job and group:

```js
{ tags: ['fe', 'web'], text: 'What you did, starting with a verb.' },
```

**Choose which CVs show it** with `tags`:

| Tag | Shows on |
| --- | --- |
| `product` | Product Manager, Product Owner, Business Analyst, Data Analyst, Assistant Manager |
| `ba` | Business Analyst, Product Owner, Product Manager, Data Analyst, Assistant Manager |
| `data` | Data Analyst, Product Manager, Business Analyst, AI Engineer, Assistant Manager |
| `fe` | Front-end, Full-Stack, Web Developer, AI Engineer |
| `be` | Full-Stack, Web Developer, AI Engineer |
| `ai` | AI Engineer, Full-Stack |
| `web` | Web Developer, Front-end, Full-Stack |
| `lead` | Assistant Manager |
| `all` | Every CV |

(Each role's own list is under `roles` in `cv-data.js`. Change it to change what that CV shows.)

**Hide something without deleting it:** add `hidden: true`.
**Hide it on some CVs only:** add `skipRoles: ['ai-engineer']`.

**Add a new role** (for example QA Engineer): copy one block under `roles`, give it a new key,
`file` name, `title`, `summary` and `tags`, then run the build.

**Change the job title or summary for one role:** edit `title` / `summary` under `roles`.

## Keep it to 2 pages

After a build, open the PDFs. If one runs onto a third page, shorten a bullet, remove a tag so a
line leaves that CV, or narrow that role's `tags`.

## Using it with Resume Styler

The PDFs use a simple one-column layout, so they upload cleanly into
[Resume Styler](https://resume-app-rust-seven.vercel.app/) if you want a different style or a Word file.
