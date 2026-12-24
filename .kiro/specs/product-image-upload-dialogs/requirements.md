# Requirements Document

## Introduction

This feature delivers the reusable product image components for the Rose App dashboard: an `ImageUploadField` (single mode for the product cover, multiple mode for the product gallery), a `GalleryDialog`, a `CoverDialog`, and the "View product cover" / "View product gallery" buttons from the Update Product frame. The Products Add and Update ticket (owned by another student) consumes these components through an agreed props contract. These components make no API calls; the Add/Update forms upload files on save.

Values come from the Figma file "Rose App (Enhanced)" and Swagger. Items marked **[ASSUMPTION]** come from the build spec's [PROPOSAL] items or from detailing decisions. They are not in Figma or the API and need confirmation from the designer or lead before they are treated as final.

### Workspace findings (inspected before writing)

- shadcn primitives live in `src/shared/ui/` (not `components/ui/`): `dialog.tsx`, `button.tsx`, `label.tsx`, `input.tsx` exist. They must not be edited.
- `src/shared/ui/dialog.tsx` `DialogContent` renders a built-in close button with physical `right-4` positioning and a hardcoded English "Close" label. The dialogs need their own X button at inline end, so they compose `Dialog`, `DialogPortal`, `DialogOverlay` and `DialogTitle` from the same file instead of using `DialogContent` as is.
- Colour primitives and semantic tokens are in the root `globals.css` (imported by `src/app/[locale]/layout.tsx`). `components.json` and `README.md` point to `src/app/globals.css`, which does not exist.
- Messages loaded at runtime are `src/i18n/messages/en.json` and `ar.json`, and they are **nested** (e.g. `dashboard.overviewStats.stats`). The root `messages/` folder is not referenced by `request.ts`.
- `lucide-react` is installed. The Inter font for the dashboard is provided by `src/shared/lib/fonts/dashboard.font.ts` (Latin only; Arabic keeps the app font).
- `parseGallery()` in `src/shared/lib/utils/product.ts` already parses the gallery JSON string.
- `next.config.ts` allows remote images from `rose-app.elevate-bootcamp.cloud` under `/storage/**` and `/api/upload/**`.
- `package.json` has **no Storybook and no test runner** (no Jest, Vitest or Testing Library).

## Glossary

- **ImageUploadField**: The reusable form field component that lets an admin choose, preview and remove product images.
- **Single_Mode**: The ImageUploadField mode that holds at most one image (product cover).
- **Multiple_Mode**: The ImageUploadField mode that holds a list of images (product gallery).
- **Upload_Box**: The 50px-high bordered box inside the ImageUploadField that shows the box content at inline start and the Upload_Button at inline end.
- **Upload_Button**: The "Upload file" control with the Lucide `upload` icon, placed at the inline end of the Upload_Box, that opens the native file picker.
- **File_Input**: The native `<input type="file">` element used by the ImageUploadField.
- **Image_Item**: One entry in the ImageUploadField value: either `{ kind: "existing"; id; url }` (an image already stored on the server) or `{ kind: "new"; id; file }` (a file chosen in the browser).
- **Existing_Image**: An Image_Item of kind `"existing"`.
- **New_Image**: An Image_Item of kind `"new"`.
- **Thumbnail**: The 64x64 preview tile for one Image_Item shown under the Upload_Box.
- **Thumbnail_Generator**: The client-side logic that resizes a New_Image file into a small preview blob and creates an object URL for the Thumbnail.
- **Object_URL**: A URL created with `URL.createObjectURL` that must be released with `URL.revokeObjectURL`.
- **Rejection_Message**: The internal message the ImageUploadField shows when one or more chosen files are rejected.
- **Error_Prop**: The `error` string passed to the ImageUploadField by React Hook Form.
- **Allowed_Types**: The accepted MIME types; default `image/jpeg`, `image/png`, `image/gif`, `image/webp` (Swagger).
- **Max_Size**: The maximum size of one file; default 5 MB (5 * 1024 * 1024 bytes, Swagger).
- **Max_Files**: The optional maximum number of Image_Items in Multiple_Mode, passed by the consumer.
- **Viewer_Image**: An image shown in a dialog: `{ id; url; alt }`.
- **Image_Viewer_Dialog**: The internal dialog shell shared by the GalleryDialog and the CoverDialog.
- **GalleryDialog**: The 933x690 dialog that shows a list of Viewer_Images with dots and previous/next navigation.
- **CoverDialog**: The dialog that shows the single product cover Viewer_Image.
- **Image_Area**: The 789x480 region inside the Image_Viewer_Dialog that displays the current image.
- **Dot_Navigation**: The row of 14x14 circular buttons that select an image by position.
- **Counter**: The "{current} / {total}" text that replaces Dot_Navigation when there are more than 8 images.
- **Arrow_Buttons**: The previous and next 35x35 round buttons with chevron icons.
- **View_Buttons**: The "View product cover" and "View product gallery" buttons from the Update Product frame.
- **Opener**: The element that had focus when a dialog opened.
- **Consumer**: The Products Add/Update form code that renders these components.
- **Inline_Start / Inline_End**: The logical start and end of a line; left and right in LTR, right and left in RTL.

## Requirements

### Requirement 1: Upload field structure

**User Story:** As an admin, I want the cover and gallery upload fields to look like the Figma Add Product frame, so that the form is consistent with the design.

#### Acceptance Criteria

1. THE ImageUploadField SHALL render one root element that contains a vertical stack with a 6px gap between adjacent children. From top to bottom, the stack SHALL hold the label, the Upload_Box, and the error message area.
2. IF neither a Rejection_Message nor a non-empty Error_Prop exists, THEN THE ImageUploadField SHALL render no error message element, and SHALL leave no 6px gap below the Upload_Box. An Error_Prop that is `undefined` or an empty string counts as absent.
3. THE ImageUploadField SHALL render the `label` prop text above the Upload_Box on one line, in Inter 500, 14px, line-height 17px (the height Figma renders for Inter 14px at 100%).
4. IF the `required` prop is true, THEN THE ImageUploadField SHALL show a red "*" required marker right after the label text, on the same line as the label.
5. IF the `required` prop is false or not provided, THEN THE ImageUploadField SHALL show no required marker next to the label.
6. THE Upload_Box SHALL fill the width of the root element. It SHALL have 16px inline padding, a 10px radius, a 1px solid border and vertically centred content. The box content SHALL sit at Inline_Start and the Upload_Button at Inline_End.
7. THE Upload_Box SHALL stay exactly 50px high in every visual state and for every box content (empty, file name, count text, or "Review current image(s)").
8. THE ImageUploadField root element SHALL render 73px high when no error message is shown (17px label + 6px gap + 50px box). It SHALL render 96px high when a one-line error message is shown (73px + 6px gap + 17px message). Both heights exclude the Thumbnail row and are measured at 100% browser zoom. Figma shows 95px with an error because it draws the box 49px high in that state; the box stays 50px here to avoid a layout jump.
9. THE Upload_Button SHALL contain, in order from Inline_Start, the Lucide `upload` icon at 18x18 with a drawn stroke of 1.25px (`strokeWidth` 1.67, because Lucide scales the stroke with the icon: 1.25 x 24 / 18), a 6px gap, and the localised "Upload file" text in Inter 400, 14px, line-height 100%. The content SHALL sit in a 30px-high area with 6px block padding, 10px inline padding and a 10px radius.
10. THE Upload_Button SHALL keep the "Upload file" text on one line without wrapping, SHALL keep its full width when the box content is long, and SHALL hide the `upload` icon from assistive technology.
11. THE ImageUploadField SHALL render the error message in Inter 400, 14px, line-height 17px, directly below the Upload_Box and above the Thumbnail row. A message longer than the root width SHALL wrap onto more lines without being cut off **[ASSUMPTION: wrapping makes the field taller than 96px]**.
12. THE ImageUploadField SHALL accept a `className` prop and apply it only to the root element. The prop SHALL be merged with the default root classes, and where the two conflict the `className` value SHALL win.

### Requirement 2: Upload field visual states

**User Story:** As an admin, I want the field to show hover, focus, error and disabled states, so that I can see what the field is doing.

#### Acceptance Criteria

1. WHILE the ImageUploadField is in the default state (pointer not over the Upload_Box, File_Input not focused, no Rejection_Message or Error_Prop shown, and `disabled` prop false or absent) in light mode, THE ImageUploadField SHALL use label zinc-800, box background white, a 1px box border in zinc-300, and Upload_Button icon and text colour maroon-500.
2. WHILE the pointer hovers over the Upload_Box in light mode and the field is neither disabled nor showing an error, THE ImageUploadField SHALL use box border zinc-400 and Upload_Button icon and text colour maroon-600, with label and box background unchanged from the default state.
3. WHILE the File_Input has focus reached with the keyboard (Tab or Shift+Tab) in light mode and the field is not showing an error, THE ImageUploadField SHALL use box border maroon-600 and Upload_Button icon and text colour maroon-500, with label and box background unchanged from the default state **[ASSUMPTION: the focus style follows keyboard focus only (focus-visible); focus from a pointer click shows the hover or default style]**.
4. WHILE a Rejection_Message or Error_Prop is shown in light mode, THE ImageUploadField SHALL use label red-600, box border red-600, Upload_Button icon and text colour maroon-500, and error message colour #EE1014, and SHALL keep these colours while the pointer hovers over the Upload_Box or the File_Input has focus **[ASSUMPTION: globals.css has no token that resolves to #EE1014 (red-600 is #dc2626), so the designer or lead must confirm whether a new primitive is added or red-600 is used]**.
5. WHILE the `disabled` prop is true in light mode, THE ImageUploadField SHALL use label zinc-400, box background zinc-100, a 1px box border that is transparent, and Upload_Button icon and text colour zinc-400, and SHALL keep these colours while the pointer hovers over the Upload_Box.
6. WHILE dark mode is active, THE ImageUploadField SHALL apply the same state rules with these dark values: default label zinc-50, box background zinc-700, border zinc-600, Upload_Button soft-pink-400; hover border zinc-500 and Upload_Button soft-pink-400; focus border soft-pink-400 and Upload_Button soft-pink-400; error label, border and error message red-500 and Upload_Button soft-pink-400; disabled label zinc-600, box background zinc-800, border zinc-700, Upload_Button zinc-600 **[ASSUMPTION: Figma gives no dark Upload_Button colour for hover, focus or error and no dark error message colour; soft-pink-400 and red-500 are used]**.
7. THE ImageUploadField SHALL express every colour through CSS variable tokens from the root `globals.css`, with no hex, rgb or arbitrary colour values in component class names, using an existing semantic token where one resolves to the required value in both light and dark mode and the primitive token otherwise.
8. WHILE the `disabled` prop is true, THE ImageUploadField SHALL set the File_Input and every Thumbnail remove button as disabled, so that clicking or pressing Enter or Space on the File_Input, the Upload_Button or any Thumbnail remove button opens no file picker and calls neither `onChange` nor `onRemove`, and the value stays unchanged.
9. WHEN the ImageUploadField moves between default, hover, focus, error and disabled states, THE Upload_Box SHALL keep its 50px height and 1px border width, and THE ImageUploadField SHALL keep its total height of 73px without an error message and 96px with a one-line error message, excluding the Thumbnail row.
10. WHILE more than one state applies, THE ImageUploadField SHALL apply the colours of exactly one state, chosen in this order of precedence: disabled, then error, then focus, then hover, then default.
11. WHILE the `disabled` prop is true, THE ImageUploadField SHALL keep the "Review current image(s)" control and the Thumbnail images able to open the CoverDialog or GalleryDialog **[ASSUMPTION: viewing does not change the value, so it stays available while disabled]**.

### Requirement 3: Upload box content

**User Story:** As an admin, I want the box to tell me what is selected, so that I know the state of the field without opening anything.

#### Acceptance Criteria

1. WHILE the value contains zero Image_Items, THE Upload_Box SHALL show no text and no icon at Inline_Start, and SHALL show only the Upload_Button at Inline_End.
2. WHILE the value contains exactly one New_Image and no Existing_Image, THE Upload_Box SHALL show that New_Image's full file name, including its extension, on a single line in Inter 400, 12px, in zinc-800 (light) or zinc-50 (dark), and SHALL cut the name with a trailing ellipsis where it would otherwise overlap the Upload_Button.
3. WHILE the value contains two or more New_Images and no Existing_Image, THE Upload_Box SHALL show the localised text "{n} images selected", where {n} equals the number of New_Images in the value, on a single line in Inter 400, 12px, in zinc-800 (light) or zinc-50 (dark), and SHALL update {n} on every change to the value **[ASSUMPTION]**.
4. WHILE the value contains at least one Existing_Image, regardless of how many New_Images it also contains, THE Upload_Box SHALL show, in place of any file name or count text, a single focusable "Review current image(s)" control made of the Lucide `image` icon (18x18, drawn stroke 0.94px, `strokeWidth` 1.25), a 4px gap, and the localised "Review current image(s)" text in Inter 400, 12px, blue-600 (light) or blue-400 (dark).
5. WHEN the admin activates the "Review current image(s)" control in Single_Mode by pointer click, Enter or Space, THE ImageUploadField SHALL open the CoverDialog showing the one Image_Item in the value.
6. WHEN the admin activates the "Review current image(s)" control in Multiple_Mode by pointer click, Enter or Space, THE ImageUploadField SHALL open the GalleryDialog with one Viewer_Image per Image_Item, Existing_Images and New_Images alike, in the same order as the value, with the image at index 0 shown first.
7. WHEN the value changes between the states in criteria 1 to 4, THE Upload_Box SHALL keep its 50px height, keep the Inline_Start content to one line, and keep the Upload_Button fully visible at Inline_End.
8. WHILE the `disabled` prop is true, THE "Review current image(s)" control SHALL still open the CoverDialog or GalleryDialog as described in criteria 5 and 6, and SHALL leave the value unchanged **[ASSUMPTION: viewing does not modify the value, so disabled blocks only selection and removal]**.

### Requirement 4: Single mode selection

**User Story:** As an admin, I want to choose or replace the product cover, so that the product has exactly one cover image.

#### Acceptance Criteria

1. WHILE in Single_Mode, THE File_Input SHALL omit the `multiple` attribute, so that the native file picker returns at most one file per selection.
2. WHEN the admin chooses one file in Single_Mode that passes the type and size checks of Requirement 6 and the duplicate check of Requirement 7, THE ImageUploadField SHALL call `onChange` exactly once with a new array holding exactly one New_Image whose `file` is the chosen file, discarding any Existing_Image or New_Image previously in the value.
3. WHEN a valid file replaces a current Image_Item in Single_Mode, THE ImageUploadField SHALL call `onRemove` exactly once with the replaced Image_Item, whether that item is an Existing_Image or a New_Image.
4. WHEN the admin chooses a valid file in Single_Mode while the value is empty, THE ImageUploadField SHALL call `onChange` with the one-item array and SHALL NOT call `onRemove`.
5. IF the admin chooses a file in Single_Mode that fails the type or size check of Requirement 6 or the duplicate check of Requirement 7, THEN THE ImageUploadField SHALL call neither `onChange` nor `onRemove`, SHALL keep the current Image_Item (or the empty value) and its Thumbnail displayed, and SHALL show the Rejection_Message naming that file.
6. IF the admin closes the native file picker in Single_Mode without choosing a file, THEN THE ImageUploadField SHALL call neither `onChange` nor `onRemove` and SHALL keep the current value and any current Rejection_Message unchanged.
7. IF the File_Input receives more than one file in Single_Mode, THEN THE ImageUploadField SHALL use only the first file in the list for criteria 2 to 5 and ignore the others **[ASSUMPTION]**.

### Requirement 5: Multiple mode selection

**User Story:** As an admin, I want to add several gallery images, so that customers see the product from different angles.

#### Acceptance Criteria

1. WHILE in Multiple_Mode, THE File_Input SHALL have the `multiple` attribute set, so that the native file picker accepts one or more files in a single selection, with no count limit applied by the picker itself (the `maxFiles` limit is applied after selection, as defined in Requirement 7).
2. WHEN the admin finishes a selection in Multiple_Mode that contains at least one valid file (a file that passes the type, size and duplicate checks of Requirements 6 and 7 and fits within `maxFiles`), THE ImageUploadField SHALL call `onChange` exactly once with a new array holding every current Image_Item (Existing_Images and New_Images) in its current order, followed by one New_Image per valid file in the order the files appear in the selection.
3. WHEN valid files are added in Multiple_Mode, THE ImageUploadField SHALL keep every current Image_Item in the value and SHALL NOT call `onRemove`.
4. WHEN the value passed back to the ImageUploadField in Multiple_Mode holds n Image_Items (n ≥ 1), THE ImageUploadField SHALL show exactly n Thumbnails in the same order as the value, each with one remove button; for example, after the admin chooses three valid images in an empty field, three Thumbnails appear in selection order and the Upload_Box shows the localised text "3 images selected".
5. IF every file in a Multiple_Mode selection is rejected, THEN THE ImageUploadField SHALL NOT call `onChange`, SHALL keep the current value and Thumbnails unchanged, and SHALL show the Rejection_Message naming each rejected file.
6. IF the admin closes the native file picker without choosing a file, THEN THE ImageUploadField SHALL NOT call `onChange` or `onRemove`, and SHALL keep the current value and any current Rejection_Message unchanged.
7. WHEN a file selection finishes, whether all files are accepted, some are rejected, or all are rejected, THE ImageUploadField SHALL reset the File_Input value to an empty string, so that choosing the same file again fires a new selection.

### Requirement 6: File type and size validation

**User Story:** As an admin, I want wrong files to be rejected with a clear message, so that I only send images the API accepts.

#### Acceptance Criteria

1. WHEN files are chosen through the File_Input, THE ImageUploadField SHALL check every chosen file, in selection order, before calling `onChange`. The type check passes only if the file's MIME type exactly equals one entry of the `accept` prop (default Allowed_Types). The size check passes only if the file's size in bytes is less than or equal to the `maxSizeBytes` prop (default Max_Size, 5,242,880 bytes). The ImageUploadField SHALL run these checks before the duplicate and `maxFiles` checks in Requirement 7 **[ASSUMPTION: check order]**.
2. IF a chosen file's MIME type is empty or does not exactly equal an entry in the accepted list, THEN THE ImageUploadField SHALL exclude the file from the value and add the localised message "{name}: only JPEG, PNG, GIF or WebP images are allowed" to the Rejection_Message, where {name} is the file's full name including its extension.
3. IF a chosen file passes the type check and its size is greater than `maxSizeBytes`, THEN THE ImageUploadField SHALL exclude the file from the value and add the localised message "{name} is larger than {limit}" to the Rejection_Message. {limit} is `maxSizeBytes` divided by 1,048,576, rounded to at most one decimal place, followed by "MB", so the default gives "5MB" and 2,621,440 bytes gives "2.5MB" **[ASSUMPTION: limit formatting; the Requirement 19 string "{name} is larger than 5MB" becomes the default rendering of this message]**.
4. IF a chosen file fails both the type check and the size check, THEN THE ImageUploadField SHALL add only the type message from criterion 2 for that file to the Rejection_Message.
5. WHEN a selection contains both valid and rejected files, THE ImageUploadField SHALL call `onChange` once with the current Image_Items plus the valid files in selection order. It SHALL also show a Rejection_Message that has one line per rejected file, in selection order, so that every rejected file name appears exactly once.
6. IF every file in a selection is rejected, THEN THE ImageUploadField SHALL not call `onChange`, SHALL keep the current value and its order unchanged, and SHALL show the Rejection_Message naming every rejected file.
7. THE File_Input SHALL set its `accept` attribute to the accepted MIME types joined by commas, in the order given by the `accept` prop (default "image/jpeg,image/png,image/gif,image/webp"), so that the native picker filters files. The ImageUploadField SHALL still apply criteria 1 to 4 to any file the admin chooses despite the filter, for example through the picker's "All files" option.

### Requirement 7: Duplicate files and file count limit

**User Story:** As an admin, I want to be told when I pick the same file twice or too many files, so that the gallery has no copies and stays within the limit.

#### Acceptance Criteria

1. IF a chosen file that passed the type and size checks of Requirement 6 has the same name, size in bytes and lastModified as a New_Image already in the value, or as an earlier file in the same selection, THEN THE ImageUploadField SHALL exclude that file from the value, keep the first occurrence, and show the localised message "{name} is already added" as part of the Rejection_Message.
2. THE ImageUploadField SHALL compare chosen files only against New_Images and earlier files in the same selection when detecting duplicates, and SHALL NOT treat a chosen file as a duplicate of an Existing_Image.
3. IF a selection in Single_Mode contains only a file that is a duplicate of the current New_Image, THEN THE ImageUploadField SHALL keep the value unchanged, SHALL NOT call `onChange` or `onRemove`, and show the localised message "{name} is already added".
4. IF, in Multiple_Mode with `maxFiles` provided, the current value length (Existing_Images plus New_Images) plus the number of files left after the type, size and duplicate checks is greater than `maxFiles`, THEN THE ImageUploadField SHALL call `onChange` with the current Image_Items followed by the first (`maxFiles` minus current value length) remaining files in selection order, exclude every later file, and show the localised message "You can add up to {max} images" with {max} equal to `maxFiles`.
5. WHERE `maxFiles` is not provided, THE ImageUploadField SHALL apply no count limit in Multiple_Mode and SHALL ignore `maxFiles` in Single_Mode **[ASSUMPTION: a `maxFiles` that is not a positive integer is treated as not provided]**.
6. WHILE in Multiple_Mode with a value length greater than or equal to `maxFiles`, WHEN the admin chooses one or more files, THE ImageUploadField SHALL add no files, SHALL NOT call `onChange`, and show the localised message "You can add up to {max} images".
7. WHEN one selection triggers more than one rejection type (type, size, duplicate, count), THE ImageUploadField SHALL show a single Rejection_Message that names every file rejected for type, size or duplication and includes the count message once if the count limit was exceeded.

### Requirement 8: Rejection message and error prop

**User Story:** As an admin, I want to see one clear error at a time, so that I know what to fix.

#### Acceptance Criteria

1. WHEN a file selection excludes one or more files under Requirement 6 or Requirement 7, THE ImageUploadField SHALL store the Rejection_Message as internal state. The new message SHALL replace any earlier Rejection_Message rather than add to it, and the rejection SHALL NOT trigger an `onChange` call beyond the valid files that Requirements 4 to 7 add.
2. WHEN a later file selection excludes no file, or the admin activates a Thumbnail remove button, THE ImageUploadField SHALL clear the Rejection_Message.
3. WHILE both a non-empty Rejection_Message and a non-empty Error_Prop exist, THE ImageUploadField SHALL show only the Rejection_Message in the error message area and SHALL NOT show the Error_Prop text anywhere in the field.
4. WHILE no Rejection_Message exists and the Error_Prop is a non-empty string, THE ImageUploadField SHALL show the Error_Prop in the error message area.
5. WHILE a Rejection_Message or a non-empty Error_Prop is shown, THE ImageUploadField SHALL render exactly one error message element. That element SHALL have `role="alert"` and an `id` that is unique among all ImageUploadField instances on the page, and the File_Input `aria-describedby` SHALL reference that `id`.
6. IF no Rejection_Message exists and the Error_Prop is undefined or an empty string, THEN THE ImageUploadField SHALL render no error message element and SHALL omit the error message `id` from the File_Input `aria-describedby`.
7. IF the admin closes the native file picker without choosing a file, THEN THE ImageUploadField SHALL keep the current Rejection_Message and the current value unchanged **[ASSUMPTION]**.
8. WHEN one selection excludes several files, THE ImageUploadField SHALL show the localised message for each rejected file, in selection order, inside the single error message element **[ASSUMPTION: one line per rejected file]**.

### Requirement 9: Thumbnails and removal

**User Story:** As an admin, I want thumbnails that I can remove, so that I can correct my selection before saving.

#### Acceptance Criteria

1. WHILE the value contains 1 or more Image_Items, THE ImageUploadField SHALL show exactly one Thumbnail per Image_Item, in the same order as the value, in a row under the error message area that wraps onto further lines when the Thumbnails exceed the container width, with an 8px gap between Thumbnails horizontally and vertically **[ASSUMPTION: Thumbnail row is required by the ticket but not drawn in Figma]**.
2. WHILE the value is empty, THE ImageUploadField SHALL render no Thumbnail row and reserve no space for it, so that the field heights in Requirement 1 criterion 8 apply.
3. THE Thumbnail SHALL be 64x64px with a 10px radius, a 1px border of rgba(0,0,0,0.08), and the image scaled to fill the whole 64x64 tile while keeping its aspect ratio, with overflow cropped at the tile edges **[ASSUMPTION]**.
4. THE Thumbnail SHALL have a remove button at its top Inline_End corner that is visible without hover, has a hit area of at least 24x24px, shows the Lucide `x` icon, and has the localised accessible label "Remove {name}", where {name} is the file name for a New_Image and the last path segment of the URL for an Existing_Image **[ASSUMPTION]**.
5. WHEN the admin activates a Thumbnail remove button with a pointer click, Enter or Space, THE ImageUploadField SHALL call `onChange` once with a new array that holds every other Image_Item in its original order, and call `onRemove` once with the removed Image_Item. In Single_Mode the new array SHALL be empty.
6. WHEN the admin activates a Thumbnail remove button, THE ImageUploadField SHALL leave the CoverDialog and the GalleryDialog closed.
7. WHEN the admin removes an Existing_Image, THE ImageUploadField SHALL drop only the Image_Item with that `id` from the value, keep every other Existing_Image and New_Image with the same `id` and position order, call `onRemove` for no other Image_Item, and make no network request.
8. WHEN the admin activates a Thumbnail image with a pointer click, Enter or Space, THE ImageUploadField SHALL open the CoverDialog with that Image_Item in Single_Mode, or open the GalleryDialog with all Image_Items at that Image_Item's 0-based position in the value in Multiple_Mode. The Thumbnail image control SHALL be reachable with the Tab key and have a localised accessible label that includes {name} **[ASSUMPTION]**.
9. THE Thumbnail for an Existing_Image SHALL display the image at its `url`, and the Thumbnail for a New_Image SHALL display the preview produced by the Thumbnail_Generator.
10. IF the image of an Existing_Image Thumbnail fails to load, THEN THE Thumbnail SHALL keep its 64x64 size, show the Lucide `image` icon placeholder, and keep the remove button and the Thumbnail image control working **[ASSUMPTION]**.
11. WHEN a Thumbnail is removed by its remove button, THE ImageUploadField SHALL move keyboard focus to the remove button of the Thumbnail that now holds the same position. If no Thumbnail holds that position, focus SHALL move to the remove button of the new last Thumbnail, and if no Thumbnails remain, to the File_Input **[ASSUMPTION]**.

### Requirement 10: Preview performance and object URL lifecycle

**User Story:** As an admin, I want the page to stay responsive when I choose large images, so that I can keep working while previews load.

#### Acceptance Criteria

1. WHEN a New_Image is added to the value, THE Thumbnail_Generator SHALL create one preview image of the file, 128px wide with the height scaled to keep the file's aspect ratio, and the Thumbnail SHALL display that preview instead of the full file **[ASSUMPTION: 128px = 64px tile at 2x pixel density]**.
2. WHILE a New_Image stays in the value, THE Thumbnail_Generator SHALL keep using the preview already created for that Image_Item `id` and SHALL NOT create a new preview when the ImageUploadField re-renders.
3. WHEN several New_Images are added at once, THE Thumbnail_Generator SHALL process the files in value order and SHALL start a file only after the previous file's preview has been created or has failed.
4. WHILE a Thumbnail preview is being generated, THE Thumbnail SHALL show a placeholder filling the 64x64 tile with no image content, and SHALL keep its remove button operable.
5. WHILE any Thumbnail preview is being generated, THE ImageUploadField SHALL keep the Upload_Button, the File_Input and every Thumbnail remove button operable.
6. IF the Thumbnail_Generator cannot decode a file, THEN THE Thumbnail SHALL show the Lucide `image` icon placeholder in the 64x64 tile, keep the Image_Item in the value and removable, show no Rejection_Message for that file, and THE Thumbnail_Generator SHALL continue with the next file.
7. WHEN an Image_Item is removed or replaced, THE ImageUploadField SHALL revoke every Object_URL created for that Image_Item.
8. IF an Image_Item is removed or replaced while its preview is still being generated, THEN THE Thumbnail_Generator SHALL discard that preview, leave no Object_URL unrevoked for that Image_Item, and continue with the next file.
9. WHEN the ImageUploadField unmounts, THE ImageUploadField SHALL revoke every Object_URL it created, and THE Thumbnail_Generator SHALL stop pending work and create no Object_URL after unmount.
10. THE ImageUploadField SHALL create Object_URLs inside effects with matching cleanup, so that under React Strict Mode double mounting every displayed Thumbnail preview loads and no displayed image references a revoked Object_URL.
11. WHEN the GalleryDialog or CoverDialog shows a New_Image, THE dialog SHALL display it from an Object_URL of the full file, and SHALL revoke that Object_URL when the admin navigates to another image, the dialog closes, or the dialog unmounts.

### Requirement 11: React Hook Form integration and value contract

**User Story:** As the developer of the Add/Update forms, I want a controlled field that works with React Hook Form, so that I can validate it with Zod and submit it on save.

#### Acceptance Criteria

1. THE ImageUploadField SHALL be a controlled component that derives its box content, Thumbnails and Thumbnail order only from the `value` prop. It SHALL keep no internal copy of the value, so that when the Consumer passes a new `value` the next render shows exactly the Image_Items in that `value`.
2. THE ImageUploadField SHALL accept the props `mode`, `label`, `value`, `onChange`, `onBlur`, `onRemove`, `error`, `required`, `disabled`, `maxFiles`, `maxSizeBytes`, `accept` and `className` with the names, types, optionality and defaults defined in the Props Contract section.
3. WHEN keyboard focus moves from any focusable control inside the ImageUploadField (the File_Input, the "Review current image(s)" control, a Thumbnail image or a Thumbnail remove button) to an element outside the ImageUploadField, or to no element, THE ImageUploadField SHALL call `onBlur` exactly once. Focus moves between controls inside the ImageUploadField SHALL NOT call `onBlur`.
4. WHEN the ImageUploadField creates a New_Image, THE ImageUploadField SHALL assign it a non-empty string `id` that differs from the `id` of every Image_Item in the current `value` and of every other New_Image created in the same selection. Every later `onChange` call SHALL report that New_Image with the same `id`.
5. WHEN the ImageUploadField receives a `value` that mixes Existing_Images and New_Images, THE ImageUploadField SHALL show one Thumbnail per Image_Item in `value` order. Every `onChange` call SHALL pass each kept Existing_Image with its original `kind`, `id` and `url` unchanged, so that the Update page can show server images next to newly chosen files.
6. FOR ALL sequences of valid additions and removals, THE value passed to `onChange` SHALL contain no two Image_Items with the same `id`, and in Single_Mode SHALL contain at most one Image_Item (invariant).
7. WHEN a selection or removal changes the value, THE ImageUploadField SHALL call `onChange` exactly once with a new array instance and SHALL NOT mutate the array or the Image_Items received in the `value` prop.
8. IF a selection adds no Image_Item because every chosen file is rejected, or the admin cancels the native file picker, THEN THE ImageUploadField SHALL NOT call `onChange` or `onRemove`. The Consumer's form value SHALL remain unchanged. The ImageUploadField SHALL NOT call `onChange` on mount or on re-render.
9. IF the ImageUploadField receives a `value` with more than one Image_Item in Single_Mode, THEN THE ImageUploadField SHALL display only the first Image_Item. On the next valid selection it SHALL call `onChange` with a list holding only the new New_Image, and call `onRemove` once for each Image_Item it replaced **[ASSUMPTION]**.

### Requirement 12: Upload field accessibility

**User Story:** As an admin who uses a keyboard or screen reader, I want the upload field to be operable and announced, so that I can add images without a mouse.

#### Acceptance Criteria

1. THE File_Input SHALL be a native `<input type="file">` that is reachable with the Tab key as exactly one tab stop for the Upload_Box, and SHALL be associated with the `label` prop text so that its accessible name equals the `label` prop text; the Upload_Button SHALL NOT add a separate tab stop.
2. WHEN the File_Input has keyboard focus and the admin presses Enter or Space, THE File_Input SHALL open the native file picker, and closing the picker without choosing a file SHALL leave the value unchanged and return keyboard focus to the File_Input.
3. WHILE a Rejection_Message or Error_Prop is shown, THE File_Input SHALL have `aria-invalid="true"` and an `aria-describedby` value that includes the `id` of the error message element; WHILE neither a Rejection_Message nor an Error_Prop is shown, THE File_Input SHALL have no `aria-invalid="true"` and its `aria-describedby` SHALL NOT reference the error message `id`.
4. WHILE the `required` prop is true, THE File_Input SHALL expose `aria-required="true"`; WHILE the `required` prop is false or not provided, THE File_Input SHALL NOT expose `aria-required="true"`.
5. THE Thumbnail remove buttons, the Thumbnail image controls from Requirement 9 criterion 8, and the "Review current image(s)" control SHALL each be a button element reachable with the Tab key, activatable with Enter and Space, and SHALL show a focus indicator on keyboard focus that is at least 2px thick, visible on all sides of the control, and has a contrast ratio of at least 3:1 against the adjacent background in both light and dark mode **[ASSUMPTION: indicator thickness and contrast follow WCAG 2.2 focus appearance; not drawn in Figma]**.
6. THE ImageUploadField SHALL place its focusable controls in this Tab order: File_Input, "Review current image(s)" control (when shown), then for each Thumbnail in value order its image control followed by its remove button.
7. WHILE the `disabled` prop is true, THE ImageUploadField SHALL remove the File_Input and every Thumbnail remove button from the Tab order and SHALL expose the File_Input as disabled to assistive technology, while the "Review current image(s)" control and the Thumbnail image controls stay reachable per Requirement 2 criterion 11 **[ASSUMPTION: aligned with Requirement 2 criterion 11 and Requirement 3 criterion 8]**.
8. WHEN the admin removes an Image_Item with a Thumbnail remove button, THE ImageUploadField SHALL move keyboard focus as defined in Requirement 9 criterion 11.

### Requirement 13: View product cover and gallery buttons

**User Story:** As an admin on the Update Product page, I want buttons to view the saved cover and gallery, so that I can check the current images before changing them.

#### Acceptance Criteria

1. THE View_Buttons SHALL render two buttons in this DOM order: first the localised text "View product cover" preceded at Inline_Start by the Lucide `image` icon, then the localised text "View product gallery" preceded at Inline_Start by the Lucide `images` icon in the earlier drawing that Figma uses (the installed `lucide-react` version draws it differently).
2. THE View_Buttons SHALL each be 38px high with 10px padding on all sides, a 10px radius, a 6px gap between icon and text, a 1px solid border of rgba(0,0,0,0.08), no background fill, an 18x18 icon with a drawn stroke of 0.94px (`strokeWidth` 1.25), and text in Inter 400, 14px, line-height 100%, kept on a single line without wrapping.
3. WHILE light mode is active, THE View_Buttons SHALL render both the icon and the text in blue-600, and WHILE dark mode is active, THE View_Buttons SHALL render both the icon and the text in blue-400 **[ASSUMPTION: dark value matches "Review current image(s)" in Requirement 3; Figma gives light mode only]**.
4. WHILE the viewport is 768px wide or wider **[ASSUMPTION: desktop starts at the Tailwind `md` breakpoint]**, THE View_Buttons container SHALL fill its parent width (746px in the Figma desktop frame) and lay the buttons in one row with a 10px gap, aligned to Inline_End, with each button at its natural content width (173px for "View product cover" and 181px for "View product gallery" in EN per Figma).
5. WHILE the viewport is narrower than 768px, THE View_Buttons container SHALL stack the buttons vertically with a 10px gap, with each button at 100% of the container width, 38px high, and its icon and text aligned to Inline_Start.
6. WHEN the admin activates "View product cover" by click, Enter or Space, THE View_Buttons SHALL open the CoverDialog with the saved cover Viewer_Image supplied by the Consumer, or with `image` set to null WHEN no saved cover exists, so that the CoverDialog shows its load failure content per Requirement 18 criterion 3 **[ASSUMPTION: the button stays enabled when no cover exists]**.
7. WHEN the admin activates "View product gallery" by click, Enter or Space, THE View_Buttons SHALL open the GalleryDialog at index 0 with the saved gallery Viewer_Images in the order supplied by the Consumer, or with an empty list WHEN no saved gallery images exist, so that the GalleryDialog shows its load failure content per Requirement 16 criterion 7 **[ASSUMPTION: the button stays enabled when the gallery is empty]**.
8. THE View_Buttons SHALL be native buttons of type "button" that leave the surrounding Update Product form unsubmitted and its field values unchanged when activated.
9. THE View_Buttons SHALL each be reachable with the Tab key in DOM order, show a visible focus indicator while focused, and act as the Opener that receives focus again when the opened dialog closes per Requirement 17 criterion 5.

### Requirement 14: Gallery dialog layout

**User Story:** As an admin, I want the gallery dialog to match the Figma Gallery Dialog, so that the preview looks like the design.

#### Acceptance Criteria

1. WHILE the GalleryDialog is open and the viewport is at least 965px wide (933px plus 32px, the desktop threshold from Requirement 20), THE GalleryDialog panel SHALL be 933px wide and 690px high (24px top padding + 61px header + 10px gap + 539px carousel + 56px bottom padding), centred horizontally and vertically in the viewport, with a 16px radius, a white background in light mode **[ASSUMPTION: dark mode colours pending Open question 8]**, padding 24px top, 24px inline and 56px bottom, and its header and carousel stacked vertically with a 10px gap between them.
2. WHILE the GalleryDialog is open on desktop, THE GalleryDialog header SHALL be 885px wide and 61px high, with 0px top padding, 10px inline padding, 36px bottom padding, and the X close button at Inline_End of the header.
3. THE GalleryDialog X close button SHALL occupy a 25x25 box with a 12.5x12.5 X glyph centred in the box, stroke width 1.5, colour #2E2E30 at 50% opacity, no fill, and no border **[ASSUMPTION: #2E2E30 has no token yet, see Open question 5]**.
4. WHILE the GalleryDialog is open on desktop, THE GalleryDialog carousel SHALL be 789px wide and 539px high, centred horizontally in the panel, with the Image_Area above the footer and a 24px vertical gap between them (480px Image_Area + 24px gap + 35px footer).
5. WHILE the GalleryDialog is open on desktop, THE Image_Area SHALL be 789x480 with a 10px radius, a 1px solid border of rgba(0,0,0,0.08), and content clipped to the rounded corners.
6. WHEN the Image_Area shows an image, THE Image_Area SHALL scale the image to the largest size that fits entirely within the area while keeping its aspect ratio, with no part of the image cropped and the image centred horizontally and vertically.
7. THE GalleryDialog footer SHALL be 789px wide and 35px high, with Dot_Navigation (or the Counter, per Requirement 16) at Inline_Start, Arrow_Buttons at Inline_End, and both groups vertically centred in the footer.
8. THE Dot_Navigation SHALL render one 14x14 circle per image in image order from Inline_Start, with a 10px gap between dots and 6px inline padding on the row, the dot for the displayed image in maroon-600 and every other dot in rgba(0,0,0,0.15).
9. THE Arrow_Buttons SHALL be two 35x35 fully round buttons, previous at Inline_Start and next at Inline_End of the pair with a 10px gap, each with a 1px solid maroon-200 border, a transparent background, and a 25x25 chevron icon centred in the button with stroke width 2, maroon-500 for previous and maroon-600 for next, as drawn in Figma.
10. WHILE the GalleryDialog is open, THE GalleryDialog SHALL render the overlay through `DialogPortal` and `DialogOverlay` from `src/shared/ui/dialog.tsx`, covering the full viewport behind the panel, without editing that file.
11. THE GalleryDialog SHALL render the current image with `next/image`, using the current Viewer_Image `url` as the source and its `alt` as the alt text **[ASSUMPTION: `blob:` URLs for New_Images are rendered unoptimised, pending Open question 7]**.
12. WHEN the X close button, a Dot_Navigation dot or an Arrow_Button receives keyboard focus, THE GalleryDialog SHALL show a visible focus indicator on that control without changing the control's size or the position of any other footer or header element.

### Requirement 15: Gallery navigation

**User Story:** As an admin, I want to move between gallery images with the mouse or keyboard, so that I can review each image.

#### Acceptance Criteria

1. WHEN the GalleryDialog opens with `images` of length n ≥ 1, THE GalleryDialog SHALL show the image at `initialIndex` if `initialIndex` is an integer from 0 to n − 1 inclusive, and SHALL show the image at index 0 if `initialIndex` is not provided, negative, greater than n − 1, or not an integer. This rule applies on every opening, so a closed and reopened GalleryDialog does not resume from the last viewed index.
2. WHEN the admin activates the next Arrow_Button by click, Enter or Space, THE GalleryDialog SHALL show the image at index (current + 1) modulo n, so that index 0 follows index n − 1 **[ASSUMPTION: loop]**, and SHALL mark the dot (or update the Counter) for the new index as active.
3. WHEN the admin activates the previous Arrow_Button by click, Enter or Space, THE GalleryDialog SHALL show the image at index (current − 1 + n) modulo n, so that index n − 1 precedes index 0 **[ASSUMPTION: loop]**, and SHALL mark the dot (or update the Counter) for the new index as active.
4. WHEN the admin activates the dot at 1-based position k in the Dot_Navigation by click, Enter or Space, THE GalleryDialog SHALL show the image at index k − 1 and mark that dot as active. Activating the already active dot SHALL leave the current index unchanged.
5. WHILE the document direction is LTR and keyboard focus is inside the GalleryDialog panel, THE GalleryDialog SHALL move to the next image (same result as criterion 2) when the admin presses ArrowRight, and to the previous image (same result as criterion 3) when the admin presses ArrowLeft. One image change SHALL happen per keydown event.
6. WHILE the document direction is RTL and keyboard focus is inside the GalleryDialog panel, THE GalleryDialog SHALL move to the next image when the admin presses ArrowLeft and to the previous image when the admin presses ArrowRight, and SHALL mirror the chevron icons so that the previous chevron points toward Inline_Start and the next chevron points toward Inline_End.
7. THE Dot_Navigation dots SHALL be focusable buttons. The dot at 1-based position n SHALL have the localised accessible label "Go to image {n}" **[ASSUMPTION: AR copy to be added]**. Exactly one dot, the active one, SHALL have `aria-current="true"`, and every other dot SHALL have no `aria-current` attribute.
8. THE previous and next Arrow_Buttons SHALL each have a distinct localised accessible label in EN and AR naming the previous image and the next image **[ASSUMPTION: copy to be added]**.
9. WHEN the admin activates an Arrow_Button or a dot, THE GalleryDialog SHALL keep keyboard focus on the activated control.
10. IF the admin presses ArrowLeft or ArrowRight while the GalleryDialog holds exactly one image, THEN THE GalleryDialog SHALL keep showing index 0 and SHALL not change the displayed image.
11. FOR ALL image counts n ≥ 1 and start indexes i from 0 to n − 1, pressing next n times SHALL return to index i, pressing previous n times SHALL return to index i, and pressing next then previous SHALL return to index i (round-trip property).

### Requirement 16: Gallery image count and load failure states

**User Story:** As an admin, I want the gallery to work with one image, many images, or a broken image, so that the dialog never breaks.

#### Acceptance Criteria

1. WHILE the GalleryDialog holds exactly one image, THE GalleryDialog SHALL hide the Dot_Navigation, the Counter and the Arrow_Buttons, keep the Image_Area at its Requirement 14 size (Requirement 20 size on narrow viewports), and leave the image unchanged when the admin presses ArrowLeft or ArrowRight **[ASSUMPTION]**.
2. WHILE the GalleryDialog holds between 2 and 8 images inclusive, THE GalleryDialog SHALL show exactly one dot per image in the Dot_Navigation, in image order, with the dot at the current index marked active, and SHALL show no Counter.
3. WHILE the GalleryDialog holds 9 or more images, THE GalleryDialog SHALL show no dots and SHALL show the Counter "{current} / {total}" at Inline_Start of the footer in place of the Dot_Navigation, where {current} is the 1-based position of the shown image and {total} is the number of images (for example "1 / 12" for index 0 of 12 images) **[ASSUMPTION]**.
4. IF the current image fails to load, THEN THE Image_Area SHALL keep its size, border and radius, show no broken-image glyph, and show the Lucide `image` icon above the localised text "Image could not be loaded", both centred horizontally and vertically in the Image_Area **[ASSUMPTION]**.
5. WHILE the current image has failed to load, THE GalleryDialog SHALL keep the Dot_Navigation or Counter, the Arrow_Buttons, ArrowLeft/ArrowRight keyboard navigation and the closing controls of Requirement 17 working exactly as for a loaded image.
6. WHEN the admin navigates from an image that failed to load to another image, THE GalleryDialog SHALL show the new image's own result (the image when it loads, or the load failure content when it also fails), so that a failure of one image never changes how other images are shown.
7. IF the GalleryDialog receives an empty `images` list while `open` is true, THEN THE GalleryDialog SHALL show the load failure content in the Image_Area, hide the Dot_Navigation, the Counter and the Arrow_Buttons, ignore ArrowLeft and ArrowRight, keep the X button, overlay click and Escape closing the dialog, and render without a runtime error **[ASSUMPTION]**.
8. IF the `images` list changes while the GalleryDialog is open so that the current index is no longer in range, THEN THE GalleryDialog SHALL show the last image of the new list (or the empty-list content of criterion 7 when the list is empty) and update the Dot_Navigation or Counter to match the new count **[ASSUMPTION]**.

### Requirement 17: Dialog closing and focus management

**User Story:** As an admin, I want to close the dialogs in the usual ways and keep my place on the page, so that previewing does not disrupt my work.

#### Acceptance Criteria

1. WHEN the admin activates the X button with a pointer click, Enter or Space, THE Image_Viewer_Dialog SHALL call `onClose` exactly once per activation and SHALL stay rendered until the Consumer sets `open` to false.
2. WHEN the admin clicks the overlay outside the dialog panel, THE Image_Viewer_Dialog SHALL call `onClose` exactly once per click.
3. WHEN the admin presses Escape while the Image_Viewer_Dialog is open and focus is anywhere inside the dialog panel, THE Image_Viewer_Dialog SHALL call `onClose` exactly once, and the Escape key SHALL leave the GalleryDialog's current image index unchanged.
4. WHILE the Image_Viewer_Dialog is open, THE Image_Viewer_Dialog SHALL keep keyboard focus inside the dialog panel, so that Tab from the last focusable element moves focus to the first, Shift+Tab from the first moves focus to the last, and no element behind the overlay receives focus.
5. WHEN the Image_Viewer_Dialog closes by any of the X button, overlay click or Escape, THE Image_Viewer_Dialog SHALL return focus to the Opener.
6. THE Image_Viewer_Dialog SHALL expose a dialog role marked as modal, named by a visually hidden, localised title: "Product gallery" for the GalleryDialog and "Product cover image" for the CoverDialog **[ASSUMPTION: title text reuses the Requirement 19 strings]**.
7. THE X button SHALL have the localised accessible label "Close" in EN and the matching AR translation.
8. THE Image_Viewer_Dialog SHALL render each image with the `alt` attribute set to the exact `alt` string from its Viewer_Image, without adding, trimming or translating text.
9. WHEN the Image_Viewer_Dialog opens, THE Image_Viewer_Dialog SHALL move keyboard focus to the X button **[ASSUMPTION]**.
10. IF the admin clicks inside the dialog panel, including the Image_Area, Dot_Navigation, Counter, Arrow_Buttons or header outside the X button, THEN THE Image_Viewer_Dialog SHALL NOT call `onClose`.
11. WHILE the Image_Viewer_Dialog is open, THE page behind the overlay SHALL NOT scroll, and WHEN the Image_Viewer_Dialog closes, THE page SHALL keep the scroll position it had before the dialog opened.

### Requirement 18: Cover dialog

**User Story:** As an admin, I want to view the product cover in a dialog, so that I can check it at a larger size.

#### Acceptance Criteria

1. THE CoverDialog SHALL reuse the Image_Viewer_Dialog shell, with the same panel width, radius, background, padding, header, X button, overlay and Image_Area size as the GalleryDialog (Requirement 14 criteria 1 to 6 and 10, Requirement 20 criteria 3 to 6), and SHALL render no Dot_Navigation, no Counter, no Arrow_Buttons and no footer row **[ASSUMPTION: Figma has no separate cover dialog]**.
2. WHILE `open` is true and `image` is not null, THE CoverDialog SHALL show that single Viewer_Image in the Image_Area with `next/image`, scaled to fit inside the area without cropping and with the `alt` text from the Viewer_Image.
3. IF `open` is true and `image` is null, THEN THE CoverDialog SHALL show the load failure content (the Lucide `image` icon and the localised text "Image could not be loaded") in an Image_Area that keeps its size, and SHALL keep the X button working.
4. IF `open` is true and the image at `image.url` fails to load, THEN THE CoverDialog SHALL replace the image with the same load failure content in an Image_Area that keeps its size, and SHALL keep the X button working.
5. THE CoverDialog SHALL follow every closing and focus rule in Requirement 17: it calls `onClose` once per activation of the X button, overlay click or Escape press, keeps keyboard focus inside the panel while open, returns focus to the Opener on close, and has a visually hidden, localised accessible title.
6. WHILE `open` is false, THE CoverDialog SHALL render no dialog panel and no overlay, and SHALL make no request for the image URL.
7. WHILE the CoverDialog is open, THE CoverDialog SHALL change neither the displayed image nor the focused element when the admin presses ArrowLeft or ArrowRight.
8. WHEN the CoverDialog opens again or receives an `image` with a different `id`, THE CoverDialog SHALL clear any earlier load failure and try to load the current `image.url`.

### Requirement 19: Localisation and RTL

**User Story:** As an Arabic-speaking admin, I want the components in Arabic with a right-to-left layout, so that I can use the dashboard in my language.

#### Acceptance Criteria

1. THE ImageUploadField, View_Buttons, GalleryDialog and CoverDialog SHALL take every display string they own (visible text, accessible labels and visually hidden dialog titles) from next-intl messages that exist under the same key in both the EN and AR message files. No display string SHALL be written as a literal in the component source.
2. THE components SHALL use these EN / AR strings: "Product cover image" / "صورة غلاف المنتج"; "Product gallery" / "معرض صور المنتج"; "Upload file" / "رفع ملف"; "Review current image(s)" / "عرض الصور الحالية"; "View product cover" / "عرض غلاف المنتج"; "View product gallery" / "عرض معرض صور المنتج"; "Product cover is required" / "صورة غلاف المنتج مطلوبة"; "Product gallery images are required" / "صور معرض المنتج مطلوبة"; "{name}: only JPEG, PNG, GIF or WebP images are allowed" / "{name}: يُسمح فقط بصور JPEG أو PNG أو GIF أو WebP"; "{name} is larger than {size}MB" / "حجم {name} أكبر من {size} ميجابايت", where {size} is `maxSizeBytes` divided by 1,048,576 and equals 5 by default; "{name} is already added" / "تمت إضافة {name} من قبل"; "You can add up to {max} images" / "يمكنك إضافة {max} صور كحد أقصى" (both with ICU plural forms, for example "صورة واحدة", "صورتين", "11 صورة"); "Image could not be loaded" / "تعذر تحميل الصورة" **[ASSUMPTION: all AR, and EN beyond the Figma "required" texts]**.
3. THE components SHALL also use localised EN / AR strings for "{n} images selected", "Remove {name}", "Go to image {n}", the previous-image and next-image labels, "Close", the hidden CoverDialog and GalleryDialog titles, and the Counter "{current} / {total}". In both locales, {n}, {max}, {current} and {total} SHALL be shown as Western digits (0–9) **[ASSUMPTION: copy and digit style to be confirmed]**.
4. THE ImageUploadField SHALL display the `label` and Error_Prop values exactly as received from the Consumer, without translating or changing them.
5. WHEN the Consumer passes the localised cover label, THE ImageUploadField SHALL show "Product cover image" (EN) or "صورة غلاف المنتج" (AR) as the label text in the default, hover, focus, error and disabled states. Only the label colour SHALL change between states.
6. THE components SHALL express every directional layout value (position, padding, margin, border side and text alignment) with logical properties (inline start/end), and SHALL contain no physical left/right layout values.
7. WHILE the document direction is RTL, THE components SHALL mirror their layout so that Inline_Start content appears on the right and Inline_End content on the left. This covers the following elements: the Upload_Button at the left of the Upload_Box; the Thumbnail remove button at the top-left corner; the dialog X button at the top-left; the Dot_Navigation on the right and the Arrow_Buttons on the left of the GalleryDialog footer; and, at desktop width, the View_Buttons aligned to the left.
8. WHILE the document direction is RTL, THE components SHALL mirror only the chevron icons of the Arrow_Buttons. Displayed images, Thumbnails and the Lucide `upload`, `image`, `images` and `x` icons SHALL keep their LTR orientation **[ASSUMPTION]**.
9. WHILE the active next-intl locale is AR, THE components SHALL show every string they own in AR and render with RTL direction. WHILE the active locale is EN, THE components SHALL show EN strings and render with LTR direction.

### Requirement 20: Responsive layout

**User Story:** As an admin on a phone, I want the field and dialogs to fit my screen, so that I can manage images on mobile.

#### Acceptance Criteria

1. THE ImageUploadField SHALL have no fixed width. It SHALL take 100% of its container's width at every viewport width from 320px to 1440px, so that it measures 364px inside the Figma desktop container at a 1440px viewport and 350px inside the Figma mobile container at a 430px viewport **[ASSUMPTION: 320px is the smallest supported viewport]**.
2. WHILE the ImageUploadField is narrower than its Figma desktop width of 364px, THE Upload_Box SHALL keep its 50px height and show the full Upload_Button icon and text on one line at Inline_End. Any file name or box text SHALL be truncated with an ellipsis to the remaining width at Inline_Start.
3. WHILE the viewport is narrower than 965px (933px dialog width plus 32px), THE Image_Viewer_Dialog SHALL be `min(933px, 100vw - 32px)` wide and centred horizontally, with at least 16px between each panel edge and the viewport edge. It SHALL also have a maximum height of `100dvh - 32px`, 16px padding on all sides, a 12px header bottom padding in place of the desktop 36px, and the same 16px radius as on desktop **[ASSUMPTION]**.
4. WHILE the viewport is narrower than 965px, THE GalleryDialog carousel SHALL be 100% of the panel content width in place of the desktop 789px. THE Image_Area SHALL be 100% of the carousel width with an aspect ratio of 789/480, keeping its 10px radius and 1px border and fitting the image inside the area without cropping **[ASSUMPTION]**.
5. WHILE the viewport is narrower than 965px, THE GalleryDialog footer SHALL keep its 35px height on one row, with Dot_Navigation or the Counter at Inline_Start and the 35x35 Arrow_Buttons at Inline_End, all at their desktop sizes.
6. WHILE the Image_Viewer_Dialog content is taller than `100dvh - 32px`, THE Image_Viewer_Dialog SHALL keep the panel within the viewport and scroll the content vertically inside the panel. The X button SHALL stay visible at the top Inline_End of the panel throughout the scroll, and the footer SHALL be reachable by scrolling inside the panel. The page behind the overlay SHALL not scroll.
7. WHILE the Image_Viewer_Dialog or the ImageUploadField is displayed at any viewport width from 320px to 1440px, THE page SHALL show no horizontal scrollbar caused by these components.
8. WHEN the viewport is resized or the device orientation changes while the Image_Viewer_Dialog is open, THE Image_Viewer_Dialog SHALL apply the sizing rules for the new viewport width without closing. It SHALL keep the current image index and keep keyboard focus inside the panel.

### Requirement 21: Integration boundary

**User Story:** As the developer of the Add/Update forms, I want these components to stay free of network calls, so that the forms control when files are uploaded.

#### Acceptance Criteria

1. THE ImageUploadField, GalleryDialog, CoverDialog and View_Buttons SHALL make zero network requests other than image loads for the `url` of an Existing_Image or a Viewer_Image being displayed, and this SHALL hold during mount, file selection, rejection, removal, opening and closing a dialog, gallery navigation and unmount.
2. THE ImageUploadField SHALL display New_Image previews and full-size dialog views only from Object_URLs created from the chosen file, so that showing a New_Image makes no network request.
3. WHEN the ImageUploadField adds a New_Image to the value, THE ImageUploadField SHALL store the original `File` object exactly as chosen in the picker, with no resizing, re-encoding or renaming, so that the Consumer can upload each file to `POST /api/upload` (multipart field `image`) on save.
4. WHEN the ImageUploadField calls `onChange`, THE ImageUploadField SHALL pass every kept Existing_Image with the same `id` and `url` string it received in the `value` prop.
5. THE pull request description required by Requirement 22 SHALL state that, on save, the Consumer uploads each New_Image file and sends the returned upload URLs together with the kept Existing_Image URLs, with cover as one URL string and gallery as an array of URL strings in the same order as the Image_Items in the value **[ASSUMPTION: gallery order follows value order]**.
6. THE pull request description required by Requirement 22 SHALL state that product responses return `gallery` as a JSON string, that the Consumer uses the existing `parseGallery()` utility to build Existing_Images, and that the Consumer gives each Existing_Image an `id` that is unique within the value.
7. THE pull request description required by Requirement 22 SHALL state that upload failures and retries are handled by the Consumer, and that the ImageUploadField value is not changed by a failed upload **[ASSUMPTION]**.

### Requirement 22: Props documentation and early delivery

**User Story:** As the other student building Add/Update, I want the props agreed and merged early, so that I can build my forms in parallel.

#### Acceptance Criteria

1. THE component source SHALL export the `ImageItem`, `ImageUploadFieldProps`, `ViewerImage`, `CoverDialogProps` and `GalleryDialogProps` types from one import entry point. The type names, property names, property types and optional markers SHALL match the Props Contract section exactly. The only allowed additions SHALL be optional props that the Consumer owner has approved in the pull request, such as `className` **[ASSUMPTION: approval recorded as a pull request comment or review]**.
2. THE pull request description SHALL list, for each of the ImageUploadField, GalleryDialog and CoverDialog, every prop with its name, TypeScript type, required or optional status, a one-sentence description, and its default value where one exists (`maxSizeBytes` 5 * 1024 * 1024 bytes, `accept` the four Allowed_Types, `initialIndex` 0).
3. THE first pull request SHALL contain an ImageUploadField, a GalleryDialog and a CoverDialog that meet Requirements 4, 5, 6, 7, 8, 9 criterion 5, 11, 15 criteria 1 to 4, 17 criteria 1 to 5, and 18 criteria 2 and 3. The Figma visual values in Requirements 1, 2, 13, 14 and 20 MAY be incomplete in that pull request and MAY be finished in a later pull request **[ASSUMPTION: "visual polish" means the Figma pixel, colour and responsive values]**.
4. THE pull request description SHALL include two React Hook Form `Controller` usage examples: one for a Single_Mode cover field and one for a Multiple_Mode gallery field. Each example SHALL pass `value`, `onChange`, `onBlur`, and `error` from `fieldState.error?.message` to the ImageUploadField.
5. WHEN the first pull request is opened for review, THE component source SHALL pass the project lint script and the TypeScript strict-mode type check with zero errors, and both `Controller` examples SHALL type-check against the exported types without type assertions or `any`.
6. IF a change to an exported contract type is needed after the first pull request is merged, THEN THE pull request containing that change SHALL describe each added, removed or changed prop and SHALL get the Consumer owner's approval before merge, and the existing exported types SHALL stay unchanged until that approval **[ASSUMPTION]**.

### Requirement 23: Stories and automated tests

**User Story:** As a reviewer, I want stories and tests for each state, so that I can check the components without running the whole dashboard.

#### Acceptance Criteria

1. WHERE Storybook is available in the project, THE feature SHALL include one ImageUploadField story per state, each rendered in isolation from static fixture data with no network request other than loading image URLs: Empty (single) with Single_Mode and an empty value; Empty (multiple) with Multiple_Mode and an empty value; Preview with Multiple_Mode and 3 New_Images; Existing images with Multiple_Mode and 2 Existing_Images; Mixed existing and new with Multiple_Mode, 1 Existing_Image and 2 New_Images; Error with the Error_Prop set to the localised "Product gallery images are required" message; Disabled with `disabled` true and 1 Existing_Image; RTL with the `ar` locale and RTL document direction; Mobile at a 375px viewport width **[ASSUMPTION: 375px mobile viewport]**.
2. WHERE Storybook is available in the project, THE feature SHALL include dialog stories, each rendered in isolation from static fixture data: Cover open with the CoverDialog open on one image; Gallery with one image showing no Dot_Navigation and no Arrow_Buttons; Gallery with four images showing four dots; Gallery with twelve images showing the Counter "1 / 12"; Failed image with a GalleryDialog whose current image URL fails to load and shows the load failure content; RTL with a four-image GalleryDialog in the `ar` locale and RTL document direction; Mobile with a four-image GalleryDialog at a 375px viewport width **[ASSUMPTION: 375px mobile viewport]**.
3. WHERE a test runner is available in the project, THE feature SHALL include ImageUploadField tests that assert each of these outcomes: choosing 3 valid images in an empty Multiple_Mode field renders 3 Thumbnails, each with a remove button; choosing a PDF file shows a Rejection_Message naming that file and the file is absent from the value passed to `onChange`; choosing an image larger than 5 * 1024 * 1024 bytes shows a Rejection_Message naming that file and the file is absent from the value; choosing a file that matches a New_Image already in the value by name, size and lastModified shows the duplicate message and the value is unchanged; choosing 4 valid files with `maxFiles` set to 3 in an empty field adds the first 3 in selection order and shows the count message; removing one Existing_Image from a value of 3 Image_Items calls `onChange` with the other 2 in their original order; `URL.revokeObjectURL` is called for every Object_URL created for an Image_Item when that Image_Item is removed, and for every remaining Object_URL when the ImageUploadField unmounts.
4. WHERE a test runner is available in the project, THE feature SHALL include property-based tests that run at least 100 generated cases per property and assert: no value passed to `onChange` contains a file whose type is outside the accepted types or whose size exceeds `maxSizeBytes`; no value contains two New_Images with the same name, size and lastModified; no value contains two Image_Items with the same `id`; no Multiple_Mode value is longer than `maxFiles` when `maxFiles` is provided; every Single_Mode value holds at most one Image_Item, and a valid replacement calls `onRemove` with the replaced Image_Item; for all image counts n from 1 to 50 and start indexes i from 0 to n−1, the gallery index stays between 0 and n−1, pressing next n times returns to i, and pressing next then previous returns to i **[ASSUMPTION: 100 cases per property, n up to 50]**.
5. WHERE a test runner is available in the project, THE feature SHALL include dialog tests that assert each of these outcomes for both the GalleryDialog and the CoverDialog: activating the X button, clicking the overlay outside the dialog panel, and pressing Escape each call `onClose` exactly once; after the dialog closes, focus is on the Opener; in the GalleryDialog with LTR direction, ArrowRight shows the next image and ArrowLeft shows the previous image; in the GalleryDialog with RTL direction, ArrowLeft shows the next image and ArrowRight shows the previous image.
6. WHERE a test runner is available in the project, THE feature SHALL run every test from criteria 3, 4 and 5 with one non-watch command that exits with zero failed tests, rendering each component on its own without the dashboard layout, authentication or network access.
7. IF Storybook or a test runner is not available in the project when the ticket is delivered, THEN THE feature SHALL add no Storybook or test library without explicit instruction from the lead, and the pull request description SHALL list each story or test from criteria 1 to 5 that was not delivered and reference Open question 2.

## Props Contract (agreed with the Add/Update ticket)

```ts
export type ImageItem =
  | { kind: "existing"; id: string; url: string }
  | { kind: "new"; id: string; file: File };

export interface ImageUploadFieldProps {
  mode: "single" | "multiple";
  label: string;
  /** Existing server images and new files live in the same list. */
  value: ImageItem[];
  onChange: (next: ImageItem[]) => void;
  onBlur?: () => void;
  onRemove?: (item: ImageItem) => void;
  /** Error from React Hook Form. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  maxFiles?: number;     // multiple mode only
  maxSizeBytes?: number; // default 5 * 1024 * 1024
  accept?: string[];     // default image/jpeg, image/png, image/gif, image/webp
  className?: string;    // added to follow the project rule on composability
}

export interface ViewerImage { id: string; url: string; alt: string }
export interface CoverDialogProps { open: boolean; image: ViewerImage | null; onClose: () => void }
export interface GalleryDialogProps { open: boolean; images: ViewerImage[]; initialIndex?: number; onClose: () => void }
```

Usage with React Hook Form:

```tsx
<Controller
  name="gallery"
  control={control}
  render={({ field, fieldState }) => (
    <ImageUploadField
      mode="multiple"
      label={t("product.gallery")}
      value={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      error={fieldState.error?.message}
      required
    />
  )}
/>
```

## Assumptions to confirm (designer / lead)

1. "{n} images selected" box text when several new files are chosen.
2. Thumbnail row: 64x64, radius 10, 8px gap, under the error message, remove button at top inline end, click opens the dialog at that image.
3. Mobile dialog sizing: `min(933px, 100vw - 32px)`, max height `100dvh - 32px`, padding 16, header bottom padding 12, Image_Area aspect ratio 789/480.
4. One image hides dots and arrows; more than 8 images switch to the "3 / 12" Counter.
5. Failed image keeps the area and shows an icon plus "Image could not be loaded"; navigation keeps working.
6. Navigation loops from last to first and first to last.
7. Resolved: the chevrons follow Figma (maroon-500 for previous, maroon-600 for next).
8. CoverDialog reuses the gallery shell with one image (Figma has only the button).
9. All Arabic copy, the EN copy beyond the Figma "required" texts, and new copy for "Remove {name}", "Go to image {n}", previous/next labels, "Close" and the hidden dialog titles.
10. Upload_Box stays 50px in every state (Figma draws 49px for hover, focus, error and disabled).
11. Viewing (Review current image(s), Thumbnail click) stays available while the field is disabled.
12. Focus moves to the X button when a dialog opens; after a Thumbnail is removed, focus moves to the next remove button, then the previous, then the File_Input.
13. Thumbnail previews are generated at 128px wide (2x the 64px tile).
14. Desktop layout for the View_Buttons starts at 768px (Tailwind `md`); dialog desktop layout starts at 965px.

## Open questions

1. **Gallery `maxFiles`:** Swagger does not document a maximum number of gallery images. Backend needs to confirm; until then the Consumer passes `maxFiles` (or omits it for no limit).
2. **Storybook and tests:** The project has no Storybook and no test runner. Should this ticket add them (for example Storybook 8 with the Next.js framework, and Vitest with Testing Library and fast-check), or should stories and tests be dropped from this ticket? The project rules forbid library changes without explicit instruction.
3. **Messages structure:** The project rules say messages are flat, but the loaded files in `src/i18n/messages/` are nested. Which structure should the new keys follow, and should they go in a new namespace (for example `dashboard.productImages`)?
4. **Folder location:** The rules describe `components/features/<feature>/`, but the code uses `src/shared/components/<area>/`. Proposed location: `src/shared/components/dashboard/product-images/`. Please confirm.
5. **Tokens without a match:** `#EE1014` (error message) and `#2E2E30` (X icon) have no primitive in `globals.css`. Figma `#D9D9D9` for the default border differs from `--zinc-300` (`#d4d4d8`). Dark "Review current image(s)" needs blue-400 while `--text-info` resolves to blue-500 in dark mode. The upload text pair (maroon-500 light / soft-pink-400 dark) has no semantic token. Should new semantic tokens be added to `globals.css`, or should the nearest existing tokens be used?
6. **Exact pixel values vs. "no arbitrary values" rule:** Sizes such as 933px, 789x480, 50px and 73px do not exist on the Tailwind scale. Can arbitrary values or new `@theme` size tokens be used for these?
7. **`next/image` with blob URLs:** New_Image previews are `blob:` URLs, which require `unoptimized` on `next/image`. Is that acceptable, or should previews use a plain `<img>` as an exception to the rule?
8. **Dark mode for the dialogs:** Figma gives the dialog a white background and light-mode colours only. Should the dialogs follow dark mode, and with which tokens?
9. **Upload URL host:** Swagger returns relative URLs such as `/api/upload/temp/{uuid}`. Confirm the base URL the Consumer prefixes, so that `next/image` remote patterns match.
10. **Field height (resolved):** The extra 3px is the label line height: Figma renders Inter 14px at 17px, not 14px. The field is 73px, and 96px with a one-line error (Figma 95px, because its error box is 49px).
