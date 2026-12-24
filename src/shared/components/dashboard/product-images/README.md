# Product images

Components for the Products Add and Update forms. They make no API calls: the form uploads the files when the admin saves.

```tsx
import {
  CoverDialog,
  GalleryDialog,
  ImageUploadField,
  ViewImagesButtons,
  type ImageItem,
  type ViewerImage,
} from "@/shared/components/dashboard/product-images";
```

## Value

Existing server images and newly chosen files live in one list. The cover uses the same list with at most one item.

```ts
type ImageItem =
  { kind: "existing"; id: string; url: string } | { kind: "new"; id: string; file: File };

type ViewerImage = { id: string; url: string; alt: string };
```

Each `id` must be unique in its list.

## ImageUploadField

| Prop           | Type                          | Default              | Notes                                                                      |
| -------------- | ----------------------------- | -------------------- | -------------------------------------------------------------------------- |
| `mode`         | `"single" \| "multiple"`      | required             | `single` for the cover, `multiple` for the gallery                         |
| `label`        | `string`                      | required             | Already translated                                                         |
| `value`        | `ImageItem[]`                 | required             | Controlled; use `[]` when empty, also in `single` mode                     |
| `onChange`     | `(next: ImageItem[]) => void` | required             | Called with the full new list; not called when every file is rejected      |
| `onBlur`       | `() => void`                  | none                 | Called when focus leaves the whole field                                   |
| `onRemove`     | `(item: ImageItem) => void`   | none                 | Called for a removed image and for a replaced cover, as well as `onChange` |
| `error`        | `string`                      | none                 | Form error, already translated. A rejected-file message is shown before it |
| `required`     | `boolean`                     | `false`              | Shows the `*`; the form still has to validate                              |
| `disabled`     | `boolean`                     | `false`              | Blocks choosing and removing; viewing still works                          |
| `maxFiles`     | `number`                      | no limit             | `multiple` only. The API does not document a limit                         |
| `maxSizeBytes` | `number`                      | 5MB                  | Per file, from Swagger                                                     |
| `accept`       | `string[]`                    | jpeg, png, gif, webp | MIME types, from Swagger. The rejection message always names these four    |
| `className`    | `string`                      | none                 | Added to the root element                                                  |

```tsx
const t = useTranslations("dashboard.productImages");

<Controller
  name="gallery"
  control={control}
  rules={{ validate: (items) => items.length > 0 || t("galleryRequired") }}
  render={({ field, fieldState }) => (
    <ImageUploadField
      mode="multiple"
      label={t("galleryLabel")}
      value={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      error={fieldState.error?.message}
      required
    />
  )}
/>;
```

For the cover, use `mode="single"` with the `coverLabel` and `coverRequired` messages.

## Dialogs

| Component           | Props                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `CoverDialog`       | `open: boolean`, `image: ViewerImage \| null`, `onClose: () => void`                     |
| `GalleryDialog`     | `open: boolean`, `images: ViewerImage[]`, `initialIndex?: number`, `onClose: () => void` |
| `ViewImagesButtons` | `cover: ViewerImage \| null`, `gallery: ViewerImage[]`, `className?: string`             |

`ViewImagesButtons` renders "View product cover" and "View product gallery" and opens the dialogs itself.
When a dialog closes, focus returns to the element that opened it.

## Saving (in the form)

1. Upload each `kind: "new"` file with `POST /api/upload` (`multipart/form-data`, field `image`, one file per request).
2. Send the returned `payload.url` values together with the `url` of every `kind: "existing"` item, in list order. `cover` is one URL string and `gallery` is an array of URL strings.

Uploaded URLs are temporary (Swagger says about one hour), so upload on save, not on selection.
