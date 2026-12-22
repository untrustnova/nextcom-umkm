import type { Locale } from '@/types/hero';

export type LocalizedText = Record<Locale, string>;

export type ServiceCategoryKey = 'all' | 'core' | 'support' | 'consulting';

export type ServiceItem = {
    id: string;
    category: Exclude<ServiceCategoryKey, 'all'>;
    title: LocalizedText;
    summary: LocalizedText;
    duration: LocalizedText;
    description: LocalizedText;
    deliverables: Record<Locale, string[]>;
};

export type ProcessStep = {
    number: string;
    title: LocalizedText;
    description: LocalizedText;
};

export type PortfolioItem = {
    id: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: LocalizedText;
    title: LocalizedText;
    category: LocalizedText;
    year: string;
    summary: LocalizedText;
    scope: Record<Locale, string[]>;
};

export type TestimonialItem = {
    id: string;
    quote: LocalizedText;
    author: LocalizedText;
    role: LocalizedText;
};

export type FaqItem = {
    id: string;
    question: LocalizedText;
    answer: LocalizedText;
};

export type SiteContent = {
    brand: {
        name: string;
        tagline: LocalizedText;
        copyrightHolder: string;
    };
    contact: {
        whatsappNumber: string;
        whatsappDisplay: string;
        email: string;
        address: LocalizedText;
        hours: LocalizedText;
        mapsUrl: string;
    };
    nav: {
        services: LocalizedText;
        profileMenu: LocalizedText;
        about: LocalizedText;
        aboutDesc: LocalizedText;
        process: LocalizedText;
        processDesc: LocalizedText;
        testimonials: LocalizedText;
        testimonialsDesc: LocalizedText;
        work: LocalizedText;
        faq: LocalizedText;
        faqDesc: LocalizedText;
        contact: LocalizedText;
        login: LocalizedText;
        dashboard: LocalizedText;
        openMenu: LocalizedText;
        closeMenu: LocalizedText;
        switchLanguage: LocalizedText;
        toggleTheme: LocalizedText;
        languageLabel: LocalizedText;
        themeLabel: LocalizedText;
        lightMode: LocalizedText;
        darkMode: LocalizedText;
        systemMode: LocalizedText;
    };
    hero: {
        pageTitle: LocalizedText;
        headline: LocalizedText;
        description: LocalizedText;
        primaryCta: LocalizedText;
        secondaryCta: LocalizedText;
        defaultAlt: LocalizedText;
        whatsappGreeting: LocalizedText;
    };
    about: {
        heading: LocalizedText;
        statement: LocalizedText;
        body: LocalizedText;
        facts: {
            label: LocalizedText;
            value: LocalizedText;
        }[];
    };
    services: {
        heading: LocalizedText;
        description: LocalizedText;
        categories: {
            key: ServiceCategoryKey;
            label: LocalizedText;
        }[];
        viewDetail: LocalizedText;
        includedLabel: LocalizedText;
        durationLabel: LocalizedText;
        inquireCta: LocalizedText;
        items: ServiceItem[];
    };
    process: {
        heading: LocalizedText;
        description: LocalizedText;
        steps: ProcessStep[];
    };
    work: {
        heading: LocalizedText;
        description: LocalizedText;
        viewProject: LocalizedText;
        scopeLabel: LocalizedText;
        sampleNote: LocalizedText;
        items: PortfolioItem[];
    };
    testimonials: {
        heading: LocalizedText;
        sampleNote: LocalizedText;
        previousLabel: LocalizedText;
        nextLabel: LocalizedText;
        items: TestimonialItem[];
    };
    faq: {
        heading: LocalizedText;
        description: LocalizedText;
        items: FaqItem[];
    };
    contactSection: {
        heading: LocalizedText;
        description: LocalizedText;
        whatsappCta: LocalizedText;
        emailLabel: LocalizedText;
        phoneLabel: LocalizedText;
        addressLabel: LocalizedText;
        hoursLabel: LocalizedText;
        mapsCta: LocalizedText;
        copyEmail: LocalizedText;
        copiedEmail: LocalizedText;
    };
    footer: {
        navigationHeading: LocalizedText;
        legalHeading: LocalizedText;
        contactHeading: LocalizedText;
        manageSite: LocalizedText;
        privacyPolicy: LocalizedText;
        termsOfService: LocalizedText;
        license: LocalizedText;
        allRightsReserved: string;
        templateCredit: LocalizedText;
        legalUpdatedLabel: LocalizedText;
        legalDocs: Record<
            'privacy' | 'terms' | 'license',
            {
                title: LocalizedText;
                updatedAt: string;
                intro: LocalizedText;
                sections: {
                    heading: LocalizedText;
                    body: LocalizedText;
                }[];
            }
        >;
    };
    admin: {
        dashboardTitle: LocalizedText;
        dashboardSubtitle: LocalizedText;
        manageHeroNav: LocalizedText;
        viewPublicSite: LocalizedText;
        heroCardTitle: LocalizedText;
        heroCardDescription: LocalizedText;
        heroStatusCustom: LocalizedText;
        heroStatusDefault: LocalizedText;
        heroManageButton: LocalizedText;
        heroPageTitle: LocalizedText;
        heroPageHeading: LocalizedText;
        heroPageDescription: LocalizedText;
        previewLabel: LocalizedText;
        previewHint: LocalizedText;
        fileLabel: LocalizedText;
        fileHelper: LocalizedText;
        dropzonePrompt: LocalizedText;
        dropzoneChange: LocalizedText;
        altIdLabel: LocalizedText;
        altIdPlaceholder: LocalizedText;
        altEnLabel: LocalizedText;
        altEnPlaceholder: LocalizedText;
        saveButton: LocalizedText;
        savingButton: LocalizedText;
        resetButton: LocalizedText;
        resetConfirmTitle: LocalizedText;
        resetConfirmDescription: LocalizedText;
        cancelButton: LocalizedText;
        confirmResetButton: LocalizedText;
        lastUpdatedLabel: LocalizedText;
        notUpdatedYet: LocalizedText;
        fileTooLarge: LocalizedText;
        invalidFileType: LocalizedText;
        unsavedPreviewBadge: LocalizedText;
        clearSelection: LocalizedText;
    };
    auth: {
        backToSite: LocalizedText;
        panelSubtitle: LocalizedText;
        showPassword: LocalizedText;
        hidePassword: LocalizedText;
        login: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            emailLabel: LocalizedText;
            emailPlaceholder: LocalizedText;
            passwordLabel: LocalizedText;
            passwordPlaceholder: LocalizedText;
            forgotPassword: LocalizedText;
            rememberMe: LocalizedText;
            submitButton: LocalizedText;
            noAccount: LocalizedText;
            registerLink: LocalizedText;
            passkeyLabel: LocalizedText;
            passkeyLoading: LocalizedText;
            passkeySeparator: LocalizedText;
        };
        register: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            nameLabel: LocalizedText;
            namePlaceholder: LocalizedText;
            emailLabel: LocalizedText;
            emailPlaceholder: LocalizedText;
            passwordLabel: LocalizedText;
            passwordPlaceholder: LocalizedText;
            confirmPasswordLabel: LocalizedText;
            confirmPasswordPlaceholder: LocalizedText;
            submitButton: LocalizedText;
            hasAccount: LocalizedText;
            loginLink: LocalizedText;
        };
        forgotPassword: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            emailLabel: LocalizedText;
            emailPlaceholder: LocalizedText;
            submitButton: LocalizedText;
            returnPrefix: LocalizedText;
            loginLink: LocalizedText;
        };
        resetPassword: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            emailLabel: LocalizedText;
            passwordLabel: LocalizedText;
            passwordPlaceholder: LocalizedText;
            confirmPasswordLabel: LocalizedText;
            confirmPasswordPlaceholder: LocalizedText;
            submitButton: LocalizedText;
        };
        verifyEmail: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            sentMessage: LocalizedText;
            resendButton: LocalizedText;
            logoutButton: LocalizedText;
        };
        confirmPassword: {
            headTitle: LocalizedText;
            title: LocalizedText;
            description: LocalizedText;
            passwordLabel: LocalizedText;
            passwordPlaceholder: LocalizedText;
            submitButton: LocalizedText;
            passkeyLabel: LocalizedText;
            passkeyLoading: LocalizedText;
            passkeySeparator: LocalizedText;
        };
        twoFactor: {
            headTitle: LocalizedText;
            codeTitle: LocalizedText;
            codeDescription: LocalizedText;
            codeToggleText: LocalizedText;
            recoveryTitle: LocalizedText;
            recoveryDescription: LocalizedText;
            recoveryToggleText: LocalizedText;
            recoveryPlaceholder: LocalizedText;
            submitButton: LocalizedText;
            togglePrefix: LocalizedText;
        };
    };
};

/**
 * Centralized starter content for the UMKM company profile template.
 * Edit this single file to adapt copy, contact details, services, and portfolio items.
 * Default language: Bahasa Indonesia ('id'), secondary: English ('en').
 */
export const siteContent: SiteContent = {
    brand: {
        name: 'Usaha Anda',
        tagline: {
            id: 'Solusi layanan profesional yang rapi, transparan, dan siap menyesuaikan kebutuhan usaha Anda.',
            en: 'Reliable, transparent service solutions tailored to your business needs.',
        },
        copyrightHolder: 'Usaha Anda',
    },
    contact: {
        whatsappNumber: '6285179760884',
        whatsappDisplay: '+62 851-7976-0884',
        email: 'halo@usahaanda.example.com',
        address: {
            id: 'Jl. Contoh Alamat Usaha No. 12, Kota Anda',
            en: '12 Example Business Street, Your City',
        },
        hours: {
            id: 'Senin sampai Sabtu, 08.00 – 17.00 WIB',
            en: 'Monday to Saturday, 08:00 – 17:00 WIB',
        },
        mapsUrl: '#kontak',
    },
    nav: {
        services: { id: 'Layanan', en: 'Services' },
        profileMenu: { id: 'Profil', en: 'Company' },
        about: { id: 'Tentang', en: 'About' },
        aboutDesc: {
            id: 'Ringkasan usaha, jam operasional, dan wilayah layanan.',
            en: 'Business overview, hours, and service coverage.',
        },
        process: { id: 'Alur kerja', en: 'Process' },
        processDesc: {
            id: 'Empat tahapan kerja dari diskusi hingga serah terima.',
            en: 'Four clear stages from inquiry to handover.',
        },
        testimonials: { id: 'Ulasan', en: 'Testimonials' },
        testimonialsDesc: {
            id: 'Contoh format ulasan dan pengalaman pelanggan.',
            en: 'Sample client feedback and review layout.',
        },
        work: { id: 'Karya', en: 'Work' },
        faq: { id: 'FAQ', en: 'FAQ' },
        faqDesc: {
            id: 'Jawaban singkat atas pertanyaan yang sering diajukan.',
            en: 'Quick answers to commonly asked questions.',
        },
        contact: { id: 'Kontak', en: 'Contact' },
        login: { id: 'Masuk', en: 'Log in' },
        dashboard: { id: 'Dashboard', en: 'Dashboard' },
        openMenu: { id: 'Buka menu', en: 'Open menu' },
        closeMenu: { id: 'Tutup menu', en: 'Close menu' },
        switchLanguage: { id: 'Ganti bahasa', en: 'Switch language' },
        toggleTheme: { id: 'Ganti tema', en: 'Toggle theme' },
        languageLabel: { id: 'Bahasa', en: 'Language' },
        themeLabel: { id: 'Tema', en: 'Theme' },
        lightMode: { id: 'Terang', en: 'Light' },
        darkMode: { id: 'Gelap', en: 'Dark' },
        systemMode: { id: 'Sistem', en: 'System' },
    },
    hero: {
        pageTitle: {
            id: 'Profil Perusahaan & Jasa',
            en: 'Company Profile & Services',
        },
        headline: {
            id: 'Layanan terpercaya untuk kebutuhan bisnis harian anda.',
            en: 'Dependable services for your everyday business.',
        },
        description: {
            id: 'Template profil UMKM satu halaman untuk mempresentasikan jasa utama, proses kerja, dan jalur konsultasi langsung.',
            en: 'A single-page company profile starter to present core services, workflow, and direct client inquiries.',
        },
        primaryCta: {
            id: 'Konsultasi via WhatsApp',
            en: 'Chat on WhatsApp',
        },
        secondaryCta: {
            id: 'Lihat layanan',
            en: 'View services',
        },
        defaultAlt: {
            id: 'Ruang kerja dan layanan modern dengan pencahayaan alami yang tenang',
            en: 'Calm, sunlit modern studio workspace representing professional services',
        },
        whatsappGreeting: {
            id: 'Halo, saya ingin berkonsultasi mengenai layanan yang tersedia.',
            en: 'Hello, I would like to inquire about your available services.',
        },
    },
    about: {
        heading: {
            id: 'Dirancang agar mudah diadaptasi berbagai sektor UMKM',
            en: 'Structured to adapt cleanly across service businesses',
        },
        statement: {
            id: 'Setiap proyek dikerjakan dengan ruang lingkup jelas, jadwal realistis, dan komunikasi yang langsung.',
            en: 'Every engagement starts with clear scope, realistic scheduling, and direct communication.',
        },
        body: {
            id: 'Ganti teks ini dengan cerita singkat usaha Anda, standar kerja, serta alasan pelanggan memilih tim Anda. Seluruh konten contoh disimpan terpusat agar cepat diperbarui.',
            en: 'Replace this copy with a concise summary of your business, working standards, and what sets your team apart. All starter content lives in one centralized file for quick updates.',
        },
        facts: [
            {
                label: { id: 'Jam operasional', en: 'Operating hours' },
                value: {
                    id: 'Senin – Sabtu, 08.00 – 17.00',
                    en: 'Mon – Sat, 08:00 – 17:00',
                },
            },
            {
                label: { id: 'Wilayah layanan', en: 'Service area' },
                value: {
                    id: 'Sesuaikan kota / cakupan Anda',
                    en: 'Set your city or coverage',
                },
            },
            {
                label: { id: 'Estimasi balasan', en: 'Response target' },
                value: {
                    id: 'Pada jam kerja via WhatsApp',
                    en: 'Within business hours via WhatsApp',
                },
            },
        ],
    },
    services: {
        heading: {
            id: 'Layanan yang kami tawarkan',
            en: 'Services we offer',
        },
        description: {
            id: 'Daftar jasa utama yang mudah disesuaikan dengan paket, estimasi pengerjaan, dan rincian cakupan.',
            en: 'Core service offerings structured for easy editing with scope notes and estimated turnaround.',
        },
        categories: [
            { key: 'all', label: { id: 'Semua', en: 'All' } },
            { key: 'core', label: { id: 'Utama', en: 'Core' } },
            { key: 'support', label: { id: 'Pendukung', en: 'Support' } },
            { key: 'consulting', label: { id: 'Konsultasi', en: 'Advisory' } },
        ],
        viewDetail: { id: 'Lihat rincian', en: 'View details' },
        includedLabel: { id: 'Cakupan pekerjaan', en: 'What is included' },
        durationLabel: { id: 'Estimasi durasi', en: 'Estimated duration' },
        inquireCta: { id: 'Tanya layanan ini', en: 'Ask about this service' },
        items: [
            {
                id: 'service-primary',
                category: 'core',
                title: {
                    id: 'Layanan Utama Satu',
                    en: 'Primary Service One',
                },
                summary: {
                    id: 'Pelaksanaan pekerjaan inti dari tahap persiapan hingga serah terima akhir.',
                    en: 'End-to-end delivery of your main service from preparation through final handover.',
                },
                duration: {
                    id: 'Sesuai skala proyek',
                    en: 'Depends on project scope',
                },
                description: {
                    id: 'Gunakan slot ini untuk layanan andalan usaha Anda, seperti instalasi, produksi, perawatan berkala, atau pengerjaan pesanan khusus.',
                    en: 'Use this slot for your flagship service, such as installation, production, scheduled maintenance, or custom orders.',
                },
                deliverables: {
                    id: [
                        'Survei atau diskusi kebutuhan awal',
                        'Rincian penawaran biaya yang transparan',
                        'Pelaksanaan sesuai standar dan jadwal',
                        'Dokumentasi hasil dan serah terima',
                    ],
                    en: [
                        'Initial needs assessment or site check',
                        'Transparent itemized quotation',
                        'Execution according to agreed standards',
                        'Result documentation and handover',
                    ],
                },
            },
            {
                id: 'service-secondary',
                category: 'core',
                title: {
                    id: 'Layanan Utama Dua',
                    en: 'Primary Service Two',
                },
                summary: {
                    id: 'Penanganan khusus untuk kebutuhan rutin maupun proyek dengan tenggat terukur.',
                    en: 'Dedicated execution for recurring operational needs or deadline-driven projects.',
                },
                duration: {
                    id: 'Harian atau paket berkala',
                    en: 'Daily or recurring schedule',
                },
                description: {
                    id: 'Cocok untuk layanan berlangganan, pengelolaan operasional, katering, jasa kebersihan, maupun pengerjaan teknis terukur.',
                    en: 'Ideal for retainer packages, operational support, catering, cleaning services, or structured technical work.',
                },
                deliverables: {
                    id: [
                        'Penjadwalan fleksibel mengikuti kebutuhan',
                        'Pengecekan kualitas sebelum penyelesaian',
                        'Laporan singkat di setiap tahapan',
                    ],
                    en: [
                        'Flexible scheduling around your operations',
                        'Quality check prior to completion',
                        'Concise progress summary per stage',
                    ],
                },
            },
            {
                id: 'service-maintenance',
                category: 'support',
                title: {
                    id: 'Perawatan & Tindak Lanjut',
                    en: 'Maintenance & Follow-up',
                },
                summary: {
                    id: 'Pendampingan pasca pengerjaan untuk menjaga kualitas dan kelancaran jangka panjang.',
                    en: 'Post-delivery care to preserve reliability and consistent quality over time.',
                },
                duration: {
                    id: 'Berkala sesuai kesepakatan',
                    en: 'Scheduled as agreed',
                },
                description: {
                    id: 'Tambahkan informasi layanan purnajual, inspeksi berkala, perbaikan ringan, atau dukungan teknis lanjutan di sini.',
                    en: 'Describe your after-sales support, periodic inspections, minor repairs, or ongoing maintenance plans here.',
                },
                deliverables: {
                    id: [
                        'Pemeriksaan berkala terjadwal',
                        'Prioritas penanganan untuk pelanggan aktif',
                        'Rekomendasi pencegahan masalah',
                    ],
                    en: [
                        'Scheduled periodic inspection',
                        'Priority response for active clients',
                        'Preventive care recommendations',
                    ],
                },
            },
            {
                id: 'service-consultation',
                category: 'consulting',
                title: {
                    id: 'Konsultasi & Perencanaan',
                    en: 'Consultation & Planning',
                },
                summary: {
                    id: 'Sesi diskusi terstruktur untuk menentukan solusi, anggaran, dan prioritas terbaik.',
                    en: 'Structured planning session to define the right scope, budget, and timeline.',
                },
                duration: {
                    id: 'Sesi awal 30 – 60 menit',
                    en: 'Initial 30 – 60 min session',
                },
                description: {
                    id: 'Bantu calon klien memahami pilihan layanan yang paling sesuai sebelum memulai pengerjaan penuh.',
                    en: 'Help prospective clients choose the most fitting option before committing to a full project.',
                },
                deliverables: {
                    id: [
                        'Pemetaan masalah dan kebutuhan utama',
                        'Opsi pendekatan dan estimasi biaya',
                        'Rencana langkah kerja yang jelas',
                    ],
                    en: [
                        'Assessment of goals and key requirements',
                        'Recommended options and cost estimate',
                        'Clear action plan and milestones',
                    ],
                },
            },
        ],
    },
    process: {
        heading: {
            id: 'Alur kerja yang sederhana',
            en: 'A straightforward working process',
        },
        description: {
            id: 'Empat tahapan jelas agar pelanggan tahu apa yang diharapkan dari awal hingga selesai.',
            en: 'Four transparent stages so clients know what to expect from first message to completion.',
        },
        steps: [
            {
                number: '01',
                title: { id: 'Hubungi & diskusi', en: 'Reach out & discuss' },
                description: {
                    id: 'Sampaikan kebutuhan, lokasi, serta target waktu melalui WhatsApp atau email.',
                    en: 'Share your goals, location, and target timeline via WhatsApp or email.',
                },
            },
            {
                number: '02',
                title: { id: 'Rincian penawaran', en: 'Scope & quotation' },
                description: {
                    id: 'Kami kirimkan estimasi biaya, daftar pekerjaan, dan jadwal yang transparan.',
                    en: 'Receive a clear breakdown of deliverables, timeline, and estimated cost.',
                },
            },
            {
                number: '03',
                title: { id: 'Pelaksanaan kerja', en: 'Execution' },
                description: {
                    id: 'Tim mulai mengerjakan sesuai kesepakatan dengan pembaruan progres berkala.',
                    en: 'Work proceeds as agreed with concise progress updates along the way.',
                },
            },
            {
                number: '04',
                title: {
                    id: 'Pemeriksaan & serah terima',
                    en: 'Review & handover',
                },
                description: {
                    id: 'Hasil diperiksa bersama hingga sesuai standar sebelum proyek ditutup.',
                    en: 'Final output is reviewed together against expectations before closing.',
                },
            },
        ],
    },
    work: {
        heading: {
            id: 'Contoh dokumentasi pekerjaan',
            en: 'Selected work showcase',
        },
        description: {
            id: 'Ruang galeri fleksibel untuk memperlihatkan hasil layanan, suasana kerja, atau studi kasus.',
            en: 'A flexible showcase grid for completed projects, workspace views, or concise case notes.',
        },
        viewProject: { id: 'Lihat ringkasan', en: 'View summary' },
        scopeLabel: { id: 'Ruang lingkup', en: 'Project scope' },
        sampleNote: {
            id: 'Ganti foto dan deskripsi contoh ini dengan dokumentasi proyek asli usaha Anda.',
            en: 'Replace these sample images and descriptions with photos from your own projects.',
        },
        items: [
            {
                id: 'work-01',
                image: '/images/work-01.jpg',
                imageWidth: 1200,
                imageHeight: 800,
                imageAlt: {
                    id: 'Meja kerja dan contoh material terorganisasi dengan pencahayaan alami',
                    en: 'Organized workshop table with material samples and natural side light',
                },
                title: {
                    id: 'Contoh Proyek Persiapan & Desain',
                    en: 'Sample Planning & Preparation Project',
                },
                category: { id: 'Perencanaan', en: 'Planning' },
                year: '2026',
                summary: {
                    id: 'Ilustrasi tata letak untuk menampilkan proses pemilihan material, perencanaan ruang lingkup, atau dokumentasi tahap awal.',
                    en: 'Layout example for showing material selection, scope planning, or early-stage preparation work.',
                },
                scope: {
                    id: [
                        'Pemetaan kebutuhan',
                        'Rencana teknis',
                        'Koordinasi jadwal',
                    ],
                    en: [
                        'Requirement mapping',
                        'Technical plan',
                        'Schedule coordination',
                    ],
                },
            },
            {
                id: 'work-02',
                image: '/images/work-02.jpg',
                imageWidth: 1200,
                imageHeight: 900,
                imageAlt: {
                    id: 'Ruang konsultasi modern yang tenang dengan meja kayu dan kursi netral',
                    en: 'Calm modern consultation room with pale wood table and neutral seating',
                },
                title: {
                    id: 'Contoh Proyek Ruang & Konsultasi',
                    en: 'Sample Space & Advisory Project',
                },
                category: { id: 'Konsultasi', en: 'Advisory' },
                year: '2026',
                summary: {
                    id: 'Cocok untuk usaha jasa profesional, konsultan, ruang rapat, atau layanan penataan lingkungan kerja.',
                    en: 'Suited for professional services, consulting engagements, meeting spaces, or interior setups.',
                },
                scope: {
                    id: [
                        'Sesi diskusi klien',
                        'Penyusunan rekomendasi',
                        'Pendampingan implementasi',
                    ],
                    en: [
                        'Client discovery session',
                        'Actionable recommendations',
                        'Implementation support',
                    ],
                },
            },
            {
                id: 'work-03',
                image: '/images/work-03.jpg',
                imageWidth: 1200,
                imageHeight: 900,
                imageAlt: {
                    id: 'Area persiapan layanan yang bersih dengan permukaan terrazzo dan baja tahan karat',
                    en: 'Clean minimalist service preparation counter in stainless steel and terrazzo',
                },
                title: {
                    id: 'Contoh Proyek Operasional & Kualitas',
                    en: 'Sample Operations & Quality Project',
                },
                category: { id: 'Operasional', en: 'Operations' },
                year: '2026',
                summary: {
                    id: 'Menunjukkan kerapian standar kerja untuk layanan perawatan, kuliner, kebersihan, maupun operasional harian.',
                    en: 'Highlights clean execution standards for maintenance, hospitality, cleaning, or daily operations.',
                },
                scope: {
                    id: [
                        'Persiapan peralatan',
                        'Kontrol kualitas',
                        'Serah terima tepat waktu',
                    ],
                    en: [
                        'Equipment prep',
                        'Quality inspection',
                        'On-time handover',
                    ],
                },
            },
            {
                id: 'work-04',
                image: '/images/work-04.jpg',
                imageWidth: 1200,
                imageHeight: 800,
                imageAlt: {
                    id: 'Tekstil linen netral terlipat rapi di atas nampan kayu ek dan batu abu-abu',
                    en: 'Neatly folded neutral linen textiles beside a pale oak tray on grey stone',
                },
                title: {
                    id: 'Contoh Proyek Kurasi & Material',
                    en: 'Sample Material & Curation Project',
                },
                category: { id: 'Material', en: 'Materials' },
                year: '2026',
                summary: {
                    id: 'Menampilkan detail pilihan bahan, kemasan, atau perlengkapan dengan pencahayaan bersih dan rapi.',
                    en: 'Showcases material selection, finishing details, or packaging standards in natural light.',
                },
                scope: {
                    id: [
                        'Seleksi bahan',
                        'Pengecekan detail',
                        'Pengemasan rapi',
                    ],
                    en: [
                        'Material selection',
                        'Detail inspection',
                        'Careful finishing',
                    ],
                },
            },
            {
                id: 'work-05',
                image: '/images/work-05.jpg',
                imageWidth: 900,
                imageHeight: 1200,
                imageAlt: {
                    id: 'Sudut resepsionis studio minimalis dengan meja batu kapur dan dinding plester bertekstur',
                    en: 'Minimalist studio reception corner with limestone counter and fluted plaster wall',
                },
                title: {
                    id: 'Contoh Proyek Area Penerimaan',
                    en: 'Sample Reception & Hospitality Space',
                },
                category: { id: 'Ruang', en: 'Spaces' },
                year: '2026',
                summary: {
                    id: 'Tata letak vertikal untuk menonjolkan detail interior, area tunggu, atau sudut layanan utama usaha Anda.',
                    en: 'Tall portrait showcase built to highlight interior corners, reception desks, or service booths.',
                },
                scope: {
                    id: [
                        'Konsep tata letak',
                        'Koordinasi pengerjaan',
                        'Sentuhan pencahayaan',
                    ],
                    en: [
                        'Layout concept',
                        'Build coordination',
                        'Lighting finish',
                    ],
                },
            },
            {
                id: 'work-06',
                image: '/images/work-06.jpg',
                imageWidth: 1200,
                imageHeight: 900,
                imageAlt: {
                    id: 'Rak kayu minimalis berisi wadah keramik matte dan kotak kraft di depan dinding hangat',
                    en: 'Minimalist oak shelving with matte stoneware vessels and kraft paper boxes',
                },
                title: {
                    id: 'Contoh Proyek Katalog & Produk',
                    en: 'Sample Product & Packaging Showcase',
                },
                category: { id: 'Katalog', en: 'Catalog' },
                year: '2026',
                summary: {
                    id: 'Cocok untuk UMKM ritel, kerajinan, F&B kemasan, atau layanan pengadaan barang dan stok.',
                    en: 'Well suited for retail SMEs, crafts, packaged goods, or procurement showcases.',
                },
                scope: {
                    id: [
                        'Penataan produk',
                        'Standar kemasan',
                        'Dokumentasi foto',
                    ],
                    en: [
                        'Product staging',
                        'Packaging standards',
                        'Photo documentation',
                    ],
                },
            },
            {
                id: 'work-07',
                image: '/images/work-07.jpg',
                imageWidth: 1200,
                imageHeight: 900,
                imageAlt: {
                    id: 'Ruang tunggu studio dengan sofa abu-abu, meja kayu terang, dan tirai linen',
                    en: 'Serene studio lounge with slate-grey sofa, pale ash table, and linen curtains',
                },
                title: {
                    id: 'Contoh Proyek Pendampingan Klien',
                    en: 'Sample Client Experience Project',
                },
                category: { id: 'Layanan', en: 'Service' },
                year: '2026',
                summary: {
                    id: 'Dokumentasi suasana ruang layanan yang nyaman bagi klien, mitra, maupun diskusi tim.',
                    en: 'Highlights welcoming client-facing environments for meetings, fittings, or consultations.',
                },
                scope: {
                    id: [
                        'Audit kenyamanan ruang',
                        'Penjadwalan kunjungan',
                        'Evaluasi kepuasan',
                    ],
                    en: [
                        'Space comfort audit',
                        'Visit scheduling',
                        'Client feedback review',
                    ],
                },
            },
            {
                id: 'work-08',
                image: '/images/work-08.jpg',
                imageWidth: 1200,
                imageHeight: 900,
                imageAlt: {
                    id: 'Tangga batu travertine dengan pegangan baja tahan karat dan bayangan cahaya alami',
                    en: 'Sunlit travertine stone steps with brushed steel handrail and diagonal shadows',
                },
                title: {
                    id: 'Contoh Proyek Finishing & Detailing',
                    en: 'Sample Finishing & Structural Detail',
                },
                category: { id: 'Detail', en: 'Finishing' },
                year: '2026',
                summary: {
                    id: 'Slot khusus untuk memamerkan presisi hasil akhir, ketahanan material, atau detail teknis pekerjaan.',
                    en: 'Dedicated frame for crisp finishing work, durable materials, or technical craftsmanship.',
                },
                scope: {
                    id: [
                        'Pemeriksaan presisi',
                        'Uji kerapian akhir',
                        'Panduan perawatan',
                    ],
                    en: [
                        'Precision inspection',
                        'Final finish check',
                        'Care guidelines',
                    ],
                },
            },
        ],
    },
    testimonials: {
        heading: {
            id: 'Ulasan pelanggan',
            en: 'Client feedback',
        },
        sampleNote: {
            id: 'Teks di bawah adalah contoh format testimoni. Ganti dengan ulasan asli pelanggan Anda.',
            en: 'Entries below illustrate the testimonial layout. Replace them with verified client quotes.',
        },
        previousLabel: { id: 'Ulasan sebelumnya', en: 'Previous testimonial' },
        nextLabel: { id: 'Ulasan berikutnya', en: 'Next testimonial' },
        items: [
            {
                id: 'sample-1',
                quote: {
                    id: '“Komunikasi sejak awal sangat jelas, jadwal pengerjaan tepat, dan hasil akhirnya sesuai dengan yang kami diskusikan.”',
                    en: '“Communication was clear from the start, scheduling stayed on track, and the final result matched what we discussed.”',
                },
                author: { id: 'Contoh Nama Klien', en: 'Sample Client Name' },
                role: {
                    id: 'Pelaku Usaha / Ganti dengan testimoni asli',
                    en: 'Business Owner / Replace with real quote',
                },
            },
            {
                id: 'sample-2',
                quote: {
                    id: '“Rincian biaya dijelaskan secara transparan tanpa tambahan mengejutkan. Sangat memudahkan untuk kebutuhan rutin kami.”',
                    en: '“Pricing details were explained transparently without surprises. Very dependable for our recurring needs.”',
                },
                author: {
                    id: 'Contoh Pelanggan Tetap',
                    en: 'Sample Returning Client',
                },
                role: {
                    id: 'Divisi Operasional / Ganti dengan testimoni asli',
                    en: 'Operations Team / Replace with real quote',
                },
            },
        ],
    },
    faq: {
        heading: {
            id: 'Pertanyaan yang sering diajukan',
            en: 'Frequently asked questions',
        },
        description: {
            id: 'Jawaban ringkas untuk pertanyaan umum sebelum memulai kerja sama.',
            en: 'Quick answers to common questions before starting a project.',
        },
        items: [
            {
                id: 'faq-1',
                question: {
                    id: 'Bagaimana cara memesan atau berkonsultasi?',
                    en: 'How do I book or request a consultation?',
                },
                answer: {
                    id: 'Klik tombol WhatsApp di halaman ini untuk terhubung langsung, lalu ceritakan kebutuhan dan jadwal yang diinginkan. Kami akan merespons pada jam operasional.',
                    en: 'Use the WhatsApp button on this page to reach out directly with your requirements and preferred schedule. We respond during operating hours.',
                },
            },
            {
                id: 'faq-2',
                question: {
                    id: 'Apakah bisa mendapatkan estimasi biaya terlebih dahulu?',
                    en: 'Can I request a cost estimate first?',
                },
                answer: {
                    id: 'Tentu. Setelah kebutuhan dasar dipahami, kami mengirimkan rincian estimasi biaya dan cakupan pekerjaan sebelum ada komitmen pengerjaan.',
                    en: 'Yes. Once your basic scope is clear, we share an itemized estimate and schedule before you make any commitment.',
                },
            },
            {
                id: 'faq-3',
                question: {
                    id: 'Bagaimana cara mengganti foto di bagian hero?',
                    en: 'How do I replace the hero section photo?',
                },
                answer: {
                    id: 'Masuk ke halaman Dashboard sebagai admin, buka menu Foto Hero, unggah gambar baru (JPG, PNG, atau WebP maksimal 4 MB), lalu simpan. Perubahan langsung tampil di halaman utama.',
                    en: 'Sign in to the Dashboard, open Hero Photo, upload a new image (JPG, PNG, or WebP up to 4 MB), and save. Changes appear immediately on the homepage.',
                },
            },
            {
                id: 'faq-4',
                question: {
                    id: 'Apakah website ini bisa dikembangkan ke banyak halaman nanti?',
                    en: 'Can this template expand into multiple pages later?',
                },
                answer: {
                    id: 'Bisa. Fondasi Laravel, Inertia, dan komponen React yang modular memudahkan penambahan halaman khusus seperti detail layanan, katalog, atau artikel ketika dibutuhkan.',
                    en: 'Yes. The modular Laravel, Inertia, and React structure makes it easy to add dedicated pages for services, catalogs, or updates whenever needed.',
                },
            },
        ],
    },
    contactSection: {
        heading: {
            id: 'Siap mendiskusikan kebutuhan Anda?',
            en: 'Ready to discuss your needs?',
        },
        description: {
            id: 'Hubungi kami untuk konsultasi singkat, permintaan penawaran, atau informasi ketersediaan jadwal.',
            en: 'Reach out for a brief consultation, quotation request, or schedule availability.',
        },
        whatsappCta: {
            id: 'Hubungi via WhatsApp',
            en: 'Message on WhatsApp',
        },
        emailLabel: { id: 'Email', en: 'Email' },
        phoneLabel: { id: 'Telepon / WhatsApp', en: 'Phone / WhatsApp' },
        addressLabel: { id: 'Alamat', en: 'Address' },
        hoursLabel: { id: 'Jam operasional', en: 'Operating hours' },
        mapsCta: { id: 'Lihat lokasi', en: 'View location' },
        copyEmail: { id: 'Salin email', en: 'Copy email' },
        copiedEmail: { id: 'Email disalin', en: 'Email copied' },
    },
    footer: {
        navigationHeading: { id: 'Navigasi', en: 'Navigation' },
        legalHeading: { id: 'Legal', en: 'Legal' },
        contactHeading: { id: 'Kontak', en: 'Contact' },
        manageSite: { id: 'Kelola situs', en: 'Manage site' },
        privacyPolicy: { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
        termsOfService: { id: 'Syarat & Ketentuan', en: 'Terms of Service' },
        license: { id: 'Lisensi', en: 'License' },
        allRightsReserved: 'All rights reserved.',
        templateCredit: {
            id: 'Starter template profil UMKM berbasis Laravel, Inertia React, dan Tailwind CSS.',
            en: 'UMKM company profile starter template built with Laravel, Inertia React, and Tailwind CSS.',
        },
        legalUpdatedLabel: {
            id: 'Terakhir diperbarui',
            en: 'Last updated',
        },
        legalDocs: {
            privacy: {
                title: { id: 'Kebijakan Privasi', en: 'Privacy Policy' },
                updatedAt: '2026',
                intro: {
                    id: 'Contoh kebijakan privasi ini dapat disesuaikan dengan praktik pengelolaan data usaha Anda.',
                    en: 'This sample privacy policy can be tailored to match how your business handles visitor data.',
                },
                sections: [
                    {
                        heading: {
                            id: 'Data yang dikumpulkan',
                            en: 'Information we collect',
                        },
                        body: {
                            id: 'Situs profil ini menyimpan preferensi tampilan (tema terang/gelap) dan bahasa (ID/EN) pada cookie serta localStorage browser Anda. Jika Anda menghubungi kami melalui WhatsApp atau email, informasi yang Anda kirim hanya digunakan untuk menindaklanjuti permintaan Anda.',
                            en: 'This profile site stores appearance (light/dark) and language (ID/EN) preferences in your browser cookie and localStorage. When you contact us via WhatsApp or email, the information you share is used solely to respond to your inquiry.',
                        },
                    },
                    {
                        heading: {
                            id: 'Penggunaan & keamanan data',
                            en: 'Use & security of data',
                        },
                        body: {
                            id: 'Kami tidak menjual atau membagikan data kontak pelanggan kepada pihak ketiga di luar kebutuhan pengerjaan layanan yang telah disepakati.',
                            en: 'We do not sell or share client contact details with third parties beyond fulfilling the services you explicitly request.',
                        },
                    },
                    {
                        heading: {
                            id: 'Kontak privasi',
                            en: 'Privacy contact',
                        },
                        body: {
                            id: 'Pertanyaan terkait kebijakan privasi atau permintaan penghapusan data dapat disampaikan melalui alamat email usaha yang tercantum di bagian Kontak.',
                            en: 'Questions about this privacy policy or data removal requests can be sent to the business email listed in the Contact section.',
                        },
                    },
                ],
            },
            terms: {
                title: {
                    id: 'Syarat & Ketentuan (TOS)',
                    en: 'Terms of Service',
                },
                updatedAt: '2026',
                intro: {
                    id: 'Contoh syarat dan ketentuan umum untuk penggunaan website profil dan pemesanan layanan. Sesuaikan dengan aturan operasional usaha Anda.',
                    en: 'Sample terms governing use of this profile site and service inquiries. Customize to fit your business operations.',
                },
                sections: [
                    {
                        heading: {
                            id: 'Informasi layanan',
                            en: 'Service information',
                        },
                        body: {
                            id: 'Deskripsi layanan, estimasi durasi, dan dokumentasi contoh yang tampil di situs ini bersifat informatif. Rincian harga akhir, jadwal, dan ruang lingkup resmi disepakati melalui penawaran tertulis sebelum pengerjaan dimulai.',
                            en: 'Service descriptions, turnaround estimates, and sample showcase entries are informational. Final pricing, scheduling, and official scope are confirmed via written quotation before work begins.',
                        },
                    },
                    {
                        heading: {
                            id: 'Penggunaan konten',
                            en: 'Content usage',
                        },
                        body: {
                            id: 'Teks, gambar, dan materi identitas usaha pada situs ini dilindungi oleh pemilik masing-masing dan tidak diperkenankan digunakan ulang untuk kepentingan komersial tanpa izin tertulis.',
                            en: 'Text, images, and brand assets on this site remain the property of their respective owners and may not be redistributed commercially without written permission.',
                        },
                    },
                    {
                        heading: {
                            id: 'Perubahan ketentuan',
                            en: 'Updates to terms',
                        },
                        body: {
                            id: 'Ketentuan ini dapat diperbarui sewaktu-waktu sesuai perkembangan layanan dan kebijakan usaha tanpa pemberitahuan sebelumnya.',
                            en: 'These terms may be updated as services and business policies evolve without prior notice.',
                        },
                    },
                ],
            },
            license: {
                title: { id: 'Lisensi Template (MIT)', en: 'License (MIT)' },
                updatedAt: '2026',
                intro: {
                    id: 'Starter template ini disediakan di bawah Lisensi MIT agar bebas digunakan, dimodifikasi, dan dikembangkan untuk proyek pribadi maupun komersial UMKM.',
                    en: 'This starter template is released under the MIT License so you can freely use, modify, and ship it for personal or commercial UMKM projects.',
                },
                sections: [
                    {
                        heading: { id: 'MIT License', en: 'MIT License' },
                        body: {
                            id: 'Izin diberikan secara gratis kepada siapa pun yang memperoleh salinan perangkat lunak dan file dokumentasi terkait ini untuk menggunakan, menyalin, memodifikasi, menggabungkan, memublikasikan, mendistribusikan, mensublisensikan, dan/atau menjual salinan perangkat lunak tersebut, dengan syarat menyertakan pemberitahuan hak cipta dan izin ini.',
                            en: 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to including the copyright and permission notice.',
                        },
                    },
                    {
                        heading: {
                            id: 'Batasan garansi',
                            en: 'Warranty disclaimer',
                        },
                        body: {
                            id: 'Perangkat lunak disediakan apa adanya ("AS IS"), tanpa jaminan dalam bentuk apa pun, tersurat maupun tersirat. Pemilik usaha bertanggung jawab meninjau dan menyesuaikan konten hukum sebelum publikasi.',
                            en: 'The software is provided "AS IS", without warranty of any kind, express or implied. Site owners remain responsible for reviewing and customizing legal copy before launch.',
                        },
                    },
                ],
            },
        },
    },
    admin: {
        dashboardTitle: { id: 'Dashboard', en: 'Dashboard' },
        dashboardSubtitle: {
            id: 'Kelola tampilan utama website profil usaha Anda.',
            en: 'Manage the public appearance of your company profile site.',
        },
        manageHeroNav: { id: 'Foto Hero', en: 'Hero Photo' },
        viewPublicSite: { id: 'Lihat halaman utama', en: 'View live site' },
        heroCardTitle: { id: 'Foto Bagian Hero', en: 'Hero Section Photo' },
        heroCardDescription: {
            id: 'Foto utama yang pertama kali dilihat pengunjung di halaman depan. Anda dapat mengganti gambar dan teks alternatifnya kapan saja.',
            en: 'The primary photograph visitors see at the top of the homepage. You can replace the image and alt text anytime.',
        },
        heroStatusCustom: {
            id: 'Foto kustom aktif',
            en: 'Custom photo active',
        },
        heroStatusDefault: {
            id: 'Menggunakan foto default',
            en: 'Using default photo',
        },
        heroManageButton: { id: 'Kelola foto hero', en: 'Manage hero photo' },
        heroPageTitle: { id: 'Foto Hero', en: 'Hero Photo' },
        heroPageHeading: { id: 'Kelola Foto Hero', en: 'Manage Hero Photo' },
        heroPageDescription: {
            id: 'Unggah foto utama beresolusi baik untuk tampil di bagian atas halaman profil perusahaan.',
            en: 'Upload a high-resolution primary photograph displayed at the top of your public profile page.',
        },
        previewLabel: { id: 'Pratinjau langsung', en: 'Live preview' },
        previewHint: {
            id: 'Rasio ideal 4:3 atau 16:10 (minimal 400 × 300 px).',
            en: 'Ideal aspect ratio is 4:3 or 16:10 (minimum 400 × 300 px).',
        },
        fileLabel: { id: 'File gambar baru', en: 'New image file' },
        fileHelper: {
            id: 'Format JPG, PNG, atau WebP. Ukuran maksimal 4 MB.',
            en: 'JPG, PNG, or WebP format. Maximum size 4 MB.',
        },
        dropzonePrompt: {
            id: 'Klik atau seret foto ke sini',
            en: 'Click or drag a photo here',
        },
        dropzoneChange: {
            id: 'Pilih foto lain',
            en: 'Choose another photo',
        },
        altIdLabel: {
            id: 'Teks alternatif (Bahasa Indonesia)',
            en: 'Alt text (Indonesian)',
        },
        altIdPlaceholder: {
            id: 'Contoh: Ruang studio layanan kami dengan pencahayaan alami',
            en: 'Example: Our sunlit service studio workspace',
        },
        altEnLabel: {
            id: 'Teks alternatif (English)',
            en: 'Alt text (English)',
        },
        altEnPlaceholder: {
            id: 'Example: Sunlit studio space representing our services',
            en: 'Example: Sunlit studio space representing our services',
        },
        saveButton: { id: 'Simpan perubahan', en: 'Save changes' },
        savingButton: { id: 'Menyimpan…', en: 'Saving…' },
        resetButton: { id: 'Kembalikan ke default', en: 'Reset to default' },
        resetConfirmTitle: {
            id: 'Kembalikan foto hero ke default?',
            en: 'Reset hero photo to default?',
        },
        resetConfirmDescription: {
            id: 'Foto kustom yang saat ini terpasang akan dihapus dari penyimpanan dan diganti dengan gambar default template.',
            en: 'Your currently uploaded custom photo will be removed from storage and replaced with the template default image.',
        },
        cancelButton: { id: 'Batal', en: 'Cancel' },
        confirmResetButton: { id: 'Ya, kembalikan', en: 'Yes, reset' },
        lastUpdatedLabel: { id: 'Terakhir diperbarui', en: 'Last updated' },
        notUpdatedYet: {
            id: 'Belum pernah diubah',
            en: 'Not customized yet',
        },
        fileTooLarge: {
            id: 'Ukuran file melebihi batas 4 MB.',
            en: 'Selected file exceeds the 4 MB limit.',
        },
        invalidFileType: {
            id: 'Hanya mendukung file JPG, PNG, atau WebP.',
            en: 'Only JPG, PNG, or WebP files are supported.',
        },
        unsavedPreviewBadge: {
            id: 'Pratinjau belum disimpan',
            en: 'Unsaved preview',
        },
        clearSelection: {
            id: 'Batalkan pilihan',
            en: 'Clear selection',
        },
    },
    auth: {
        backToSite: { id: 'Kembali ke beranda', en: 'Back to home' },
        panelSubtitle: {
            id: 'Kelola tampilan halaman profil usaha dan foto hero secara langsung dari satu dashboard.',
            en: 'Manage your company profile presentation and hero image directly from one dashboard.',
        },
        showPassword: { id: 'Tampilkan kata sandi', en: 'Show password' },
        hidePassword: { id: 'Sembunyikan kata sandi', en: 'Hide password' },
        login: {
            headTitle: { id: 'Masuk', en: 'Log in' },
            title: { id: 'Masuk ke akun Anda', en: 'Log in to your account' },
            description: {
                id: 'Masukkan email dan kata sandi untuk membuka dashboard.',
                en: 'Enter your email and password below to access the dashboard.',
            },
            emailLabel: { id: 'Alamat email', en: 'Email address' },
            emailPlaceholder: {
                id: 'nama@usahaanda.com',
                en: 'name@example.com',
            },
            passwordLabel: { id: 'Kata sandi', en: 'Password' },
            passwordPlaceholder: {
                id: 'Masukkan kata sandi',
                en: 'Enter your password',
            },
            forgotPassword: { id: 'Lupa kata sandi?', en: 'Forgot password?' },
            rememberMe: { id: 'Ingat saya', en: 'Remember me' },
            submitButton: { id: 'Masuk', en: 'Log in' },
            noAccount: {
                id: 'Belum punya akun?',
                en: "Don't have an account?",
            },
            registerLink: { id: 'Daftar', en: 'Sign up' },
            passkeyLabel: {
                id: 'Masuk dengan passkey',
                en: 'Sign in with a passkey',
            },
            passkeyLoading: {
                id: 'Memverifikasi…',
                en: 'Authenticating…',
            },
            passkeySeparator: {
                id: 'Atau lanjutkan dengan email',
                en: 'Or continue with email',
            },
        },
        register: {
            headTitle: { id: 'Daftar', en: 'Register' },
            title: { id: 'Buat akun baru', en: 'Create an account' },
            description: {
                id: 'Lengkapi data di bawah untuk membuat akun pengelola situs.',
                en: 'Enter your details below to create your account.',
            },
            nameLabel: { id: 'Nama lengkap', en: 'Full name' },
            namePlaceholder: {
                id: 'Nama lengkap Anda',
                en: 'Your full name',
            },
            emailLabel: { id: 'Alamat email', en: 'Email address' },
            emailPlaceholder: {
                id: 'nama@usahaanda.com',
                en: 'name@example.com',
            },
            passwordLabel: { id: 'Kata sandi', en: 'Password' },
            passwordPlaceholder: {
                id: 'Buat kata sandi',
                en: 'Create a password',
            },
            confirmPasswordLabel: {
                id: 'Konfirmasi kata sandi',
                en: 'Confirm password',
            },
            confirmPasswordPlaceholder: {
                id: 'Ulangi kata sandi',
                en: 'Confirm your password',
            },
            submitButton: { id: 'Buat akun', en: 'Create account' },
            hasAccount: {
                id: 'Sudah punya akun?',
                en: 'Already have an account?',
            },
            loginLink: { id: 'Masuk', en: 'Log in' },
        },
        forgotPassword: {
            headTitle: { id: 'Lupa kata sandi', en: 'Forgot password' },
            title: { id: 'Lupa kata sandi', en: 'Forgot password' },
            description: {
                id: 'Masukkan email Anda untuk menerima tautan atur ulang kata sandi.',
                en: 'Enter your email to receive a password reset link.',
            },
            emailLabel: { id: 'Alamat email', en: 'Email address' },
            emailPlaceholder: {
                id: 'nama@usahaanda.com',
                en: 'name@example.com',
            },
            submitButton: {
                id: 'Kirim tautan reset',
                en: 'Send password reset link',
            },
            returnPrefix: { id: 'Kembali ke halaman', en: 'Or return to' },
            loginLink: { id: 'masuk', en: 'log in' },
        },
        resetPassword: {
            headTitle: { id: 'Atur ulang kata sandi', en: 'Reset password' },
            title: { id: 'Atur ulang kata sandi', en: 'Reset password' },
            description: {
                id: 'Masukkan kata sandi baru Anda di bawah ini.',
                en: 'Please enter your new password below.',
            },
            emailLabel: { id: 'Email', en: 'Email' },
            passwordLabel: { id: 'Kata sandi baru', en: 'New password' },
            passwordPlaceholder: {
                id: 'Masukkan kata sandi baru',
                en: 'Enter new password',
            },
            confirmPasswordLabel: {
                id: 'Konfirmasi kata sandi',
                en: 'Confirm password',
            },
            confirmPasswordPlaceholder: {
                id: 'Ulangi kata sandi baru',
                en: 'Confirm new password',
            },
            submitButton: { id: 'Simpan kata sandi', en: 'Reset password' },
        },
        verifyEmail: {
            headTitle: { id: 'Verifikasi email', en: 'Email verification' },
            title: { id: 'Verifikasi alamat email', en: 'Email verification' },
            description: {
                id: 'Silakan verifikasi alamat email Anda dengan mengeklik tautan yang telah kami kirimkan.',
                en: 'Please verify your email address by clicking the link we just emailed to you.',
            },
            sentMessage: {
                id: 'Tautan verifikasi baru telah dikirim ke alamat email yang Anda daftarkan.',
                en: 'A new verification link has been sent to the email address you provided during registration.',
            },
            resendButton: {
                id: 'Kirim ulang email verifikasi',
                en: 'Resend verification email',
            },
            logoutButton: { id: 'Keluar', en: 'Log out' },
        },
        confirmPassword: {
            headTitle: { id: 'Konfirmasi kata sandi', en: 'Confirm password' },
            title: { id: 'Konfirmasi kata sandi', en: 'Confirm password' },
            description: {
                id: 'Ini adalah area aman. Konfirmasi kata sandi Anda sebelum melanjutkan.',
                en: 'This is a secure area of the application. Please confirm your password before continuing.',
            },
            passwordLabel: { id: 'Kata sandi', en: 'Password' },
            passwordPlaceholder: {
                id: 'Masukkan kata sandi',
                en: 'Enter your password',
            },
            submitButton: { id: 'Konfirmasi', en: 'Confirm password' },
            passkeyLabel: {
                id: 'Konfirmasi dengan passkey',
                en: 'Confirm with passkey',
            },
            passkeyLoading: {
                id: 'Memverifikasi…',
                en: 'Confirming…',
            },
            passkeySeparator: {
                id: 'Atau konfirmasi dengan kata sandi',
                en: 'Or confirm with password',
            },
        },
        twoFactor: {
            headTitle: {
                id: 'Autentikasi dua faktor',
                en: 'Two-factor authentication',
            },
            codeTitle: {
                id: 'Kode autentikasi',
                en: 'Authentication code',
            },
            codeDescription: {
                id: 'Masukkan kode autentikasi dari aplikasi autentikator Anda.',
                en: 'Enter the authentication code provided by your authenticator application.',
            },
            codeToggleText: {
                id: 'masuk menggunakan kode pemulihan',
                en: 'login using a recovery code',
            },
            recoveryTitle: {
                id: 'Kode pemulihan',
                en: 'Recovery code',
            },
            recoveryDescription: {
                id: 'Konfirmasi akses akun dengan salah satu kode pemulihan darurat Anda.',
                en: 'Please confirm access to your account by entering one of your emergency recovery codes.',
            },
            recoveryToggleText: {
                id: 'masuk menggunakan kode autentikasi',
                en: 'login using an authentication code',
            },
            recoveryPlaceholder: {
                id: 'Masukkan kode pemulihan',
                en: 'Enter recovery code',
            },
            submitButton: { id: 'Lanjutkan', en: 'Continue' },
            togglePrefix: { id: 'Atau Anda dapat', en: 'Or you can' },
        },
    },
};

export function buildWhatsAppUrl(message: string): string {
    const cleanPhone = siteContent.contact.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
