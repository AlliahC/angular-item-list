# Angular Item List (Sample Task)

A small Angular app demonstrating a component + service pair:

- **`ItemService`** (`src/app/services/item.service.ts`) — simulates an API call
  and returns an `Observable<Item[]>`. Includes a `simulateFailure` flag you can
  flip to `true` to test the error-handling path.
- **`ItemListComponent`** (`src/app/components/item-list/`) — subscribes to
  `ItemService.getItems()`, shows a loading state, renders the list, and shows
  an error + Retry button if the call fails.
- **`Item` model** (`src/app/models/item.model.ts`) — typed interface for
  `id`, `name`, `description`.

## Project structure
```
src/app/
  models/item.model.ts
  services/item.service.ts
  components/item-list/
    item-list.component.ts
    item-list.component.html
    item-list.component.css
  app.module.ts
  app.component.ts
```

## Design decisions
- Data access is isolated in the service; the component has no knowledge of
  where the data comes from, so swapping in a real `HttpClient` call later is
  a one-line change (just replace `of(...)` with an HTTP GET).
- `subscribe({ next, error })` object syntax is used instead of the older
  positional-callback syntax, per current RxJS/Angular conventions.
- Loading and error states are tracked as separate booleans/nullable strings
  rather than overloading the `items` array, so the template stays simple
  (`*ngIf` branches don't need to guess state from data shape).
- A `Retry` button re-invokes `loadItems()` rather than reloading the page,
  keeping the UX inside the component.

## Running this project
This folder contains the app-specific source files only (not a full
Angular CLI scaffold, to keep the sample focused). To run it:

```bash
npm install -g @angular/cli
ng new angular-item-list --routing=false --style=css
# then copy the src/app files from this sample into the generated project,
# overwriting app.module.ts and app.component.ts
cd angular-item-list
ng serve
```

## Pushing to GitHub
```bash
git init
git add .
git commit -m "Initial commit: ItemList component and ItemService"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```
