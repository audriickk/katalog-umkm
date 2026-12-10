import { revalidatePath } from 'next/cache';
import { getDb } from '../lib/db';

export const dynamic = 'force-dynamic';

// === GANTI DENGAN DATA ANDA ===
const NAMA_UMKM = 'Kedai Kopi Pamsky';
const TAGLINE = 'Kopi dan camilan rumahan dari Pamulang.';
const NAMA = 'Ordrick Aditya Rcahmansyah';
const NIM = '241011700441';
// ==============================

async function tambah(formData) {
  'use server';
  const name = String(formData.get('name') || '').trim();
  const price = parseInt(formData.get('price'), 10);
  const description = String(formData.get('description') || '').trim();
  if (!name || !Number.isFinite(price) || price < 0) return;
  const sql = await getDb();
  await sql`INSERT INTO products (name, price, description) VALUES (${name}, ${price}, ${description})`;
  revalidatePath('/');
}

const rupiah = (n) => 'Rp' + Number(n).toLocaleString('id-ID');

export default async function Home() {
  let products = [];
  let error = null;
  try {
    const sql = await getDb();
    products = await sql`SELECT id, name, price, description FROM products ORDER BY id DESC`;
  } catch (e) {
    error = 'Database belum terhubung.';
  }
  return (
    <main>
      <small>KATALOG PRODUK</small>
      <h1>{NAMA_UMKM}</h1>
      <p className="muted">{TAGLINE}</p>
      <hr />
      <div className="grid">
        <form action={tambah} className="card">
          <h3>Tambah produk</h3>
          <p className="muted">Data disimpan ke database Postgres.</p>
          <label>Nama produk<input name="name" placeholder="Contoh: Kopi Tubruk" required /></label>
          <label>Harga (Rp)<input name="price" type="number" min="0" placeholder="15000" required /></label>
          <label>Deskripsi<textarea name="description" rows="3" placeholder="Keterangan singkat produk" /></label>
          <button type="submit">Simpan produk</button>
        </form>
        <section>
          <div className="row"><h3>Daftar produk</h3><span className="muted">{products.length} produk</span></div>
          {error && <p className="err">{error}</p>}
          <ul className="card list">
            {products.map((p) => (
              <li key={p.id}>
                <div className="row"><b>{p.name}</b><b>{rupiah(p.price)}</b></div>
                <span className="muted">{p.description}</span>
              </li>
            ))}
            {!error && products.length === 0 && <li className="muted">Belum ada produk.</li>}
          </ul>
        </section>
      </div>
      <hr />
      <footer className="row muted">
        <span>Dibuat oleh {NAMA}, NIM {NIM}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
