/**
 * The shop's own settings: the one file to edit when handing the site over. Everything here shows on every design.
 *
 * Contact: while `demo` is true the contact buttons only say they are a demo (nothing opens a stranger's Zalo or phone).
 * Fill in the real values and set `demo: false`:
 *   zalo      the phone number or Zalo OA id after zalo.me/   e.g. '0912345678'
 *   messenger the Facebook page's username after m.me/          e.g. 'tiembanhmay'
 *   phone     digits only, used for the call button              e.g. '0912345678'
 *
 * Cake list: paste the Google Sheet's "Publish to web → CSV" link into `sheetCsvUrl` (see docs/tiem-banh-google-sheet.md).
 * Empty: the site shows the sample cakes built into catalog.ts.
 */
export const SHOP = {
  name: 'Tiệm Bánh Mây',
  hours: '8:00 – 21:00 mỗi ngày',
  leadTime: 'Nhận đặt trước ít nhất 1 ngày',
  demo: true,
  address: '12 Phố Bánh Ngọt (địa chỉ demo)',
  phoneLabel: '0900 000 000',
  phone: '',
  zalo: '',
  messenger: '',
  sheetCsvUrl: '',
};
