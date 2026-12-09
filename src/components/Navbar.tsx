import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/caseStudyData';

interface NavbarProps {
  activeSection: string;
  scrollProgress: number;
}

export default function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="bg-white border-b border-[#E6E2DC]">
      {/* Indikator progres baca 2px */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full transition-[width] duration-150"
          style={{
            width: `${Math.round(scrollProgress * 100)}%`,
            backgroundColor: '#17594A',
          }}
        />
      </div>

      {/* Lapis 1: Penanda Kategori Artikel */}
      <div className="bg-[#FAF9F7] border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-2 text-center uppercase tracking-[0.14em] text-[11px] font-medium text-[#1F1F1F]">
          Studi Kasus Fintech · Amerika Serikat
        </div>
      </div>

      {/* Lapis 2: Masthead Publikasi dengan Identitas Mata Kuliah (Kiri) & Institusi (Kanan) */}
      <div className="border-b border-[#E6E2DC]">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-0">
            <div className="order-2 md:order-1 md:col-span-4 text-center md:text-left text-[12px] leading-[1.6] text-[#595959] md:pr-5 md:border-r md:border-[#E6E2DC] pt-3 md:pt-0 border-t md:border-t-0 border-[#E6E2DC] space-y-1">
              <p>
                <span>Mata Kuliah: </span>
                <strong className="font-semibold text-[#1F1F1F]">Teknologi Keuangan</strong>
              </p>
              <p>
                <span>Dosen Pengampu: </span>
                <a
                  href="https://scholar.google.com/citations?user=0dYYsBUAAAAJ&hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#17594A] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Soetam Rizky Wicaksono
                </a>
              </p>
            </div>

            <div className="order-1 md:order-2 md:col-span-4 text-center px-2 md:px-4">
              <a
                href="#beranda"
                className="inline-block font-serif-editorial text-2xl sm:text-3xl lg:text-[2.1rem] tracking-tight text-[#1F1F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px] px-2"
              >
                <span className="font-bold tracking-wider">CHIME</span>{' '}
                <em className="italic font-normal text-[#17594A]">Financial</em>
              </a>
            </div>

            <div className="order-3 md:order-3 md:col-span-4 text-center md:text-right text-[12px] leading-[1.65] text-[#595959] md:pl-5 md:border-l md:border-[#E6E2DC] pt-3 md:pt-0 border-t md:border-t-0 border-[#E6E2DC] space-y-0.5">
              <p>
                <a
                  href="https://machung.ac.id/prodi-sistem-informasi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1F1F1F] hover:text-[#17594A] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Program Studi Sistem Informasi
                </a>
              </p>
              <p>
                <a
                  href="https://machung.ac.id/fakultas-teknologi-dan-desain/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1F1F1F] hover:text-[#17594A] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Fakultas Teknologi dan Desain
                </a>
              </p>
              <p>
                <a
                  href="https://machung.ac.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1F1F1F] hover:text-[#17594A] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                >
                  Universitas Ma Chung
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lapis 3: Bar Navigasi Bagian Utama */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-6 py-3.5 text-[13px] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A] rounded-[2px]"
                  style={{
                    color: isActive ? '#17594A' : '#1F1F1F',
                    borderColor: isActive ? '#17594A' : 'transparent',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Navigasi Seluler */}
          <div className="lg:hidden py-2.5 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#595959]">
              Navigasi Artikel
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-editorial-nav"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#1F1F1F] bg-[#FAF9F7] border border-[#E6E2DC] rounded-[3px] cursor-pointer hover:border-[#17594A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
            >
              {mobileOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Tutup</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>

          {mobileOpen && (
            <nav
              id="mobile-editorial-nav"
              aria-label="Menu navigasi seluler"
              className="lg:hidden pb-4 pt-1 border-t border-[#E6E2DC]"
            >
              <ul className="grid grid-cols-2 gap-1.5 pt-2">
                {NAV_LINKS.map((item) => {
                  const targetId = item.href.replace('#', '');
                  const isActive = activeSection === targetId;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2 text-sm rounded-[2px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17594A]"
                        style={{
                          backgroundColor: isActive ? '#FAF9F7' : '#FFFFFF',
                          borderColor: isActive ? '#17594A' : 'transparent',
                          color: isActive ? '#17594A' : '#1F1F1F',
                          fontWeight: isActive ? 600 : 500,
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
