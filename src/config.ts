export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;
    type: "video" | "gallery" | "story" | "gift" | "rsvp";
    video?: string;
    background?: string;
    aspectRatio?: number;
    overlay?: "countdown" | "maps";
    overlayPosition?: OverlayPosition;
    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "story"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

export type StoryItem = {
    title: string;
    date?: string;
    description: string;
};

export const wedding = {
    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Bunga & Galih",

    date: "Sabtu, 26 Desember 2026",

    target: "2026-12-26T08:00:00+07:00",

    background: "/assets/images/background.jpeg",

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE
    ===================================== */

    bride: {
        nickname: "Bunga",

        name: "Bunga Wahyu Ningsih, S.M.",

        parents:
            "Bapak R. Ama & Ibu Lucy Yuliana",

        description: "Putri tunggal",
    },

    /* =====================================
       GROOM
    ===================================== */

    groom: {
        nickname: "Galih",

        name: "Galih Nugraha, S.T.",

        parents:
            "Bapak Ferry Resfian & Ibu Imas Mulyati",

        description: "Putra bungsu",
    },

    /* =====================================
       THEME

       Emerald - Olive - Burgundy - Ivory
    ===================================== */

    theme: {
        primary: "#353B20",

        secondary: "#50583A",

        background: "#171A10",

        text: "#FAF7EE",

        accent: "#D4BE97",

        active: "#E9DFC8",

        border: "#B8A078",

        inputBackground: "#FAF7EE",

        inputText: "#292D1D",

        navigation: "#172C23",

        navigationText: "#FAF7EE",

        button: "#51252E",

        buttonText: "#FAF7EE",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,

            y: 82,

            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/bernaung.mp3",

        title: "Bernaung - Feby Putri",

        volume: 0.7,

        // Mulai dari menit 02:20
        startAt: 140,

        loop: true,
    },

    /* =====================================
       WEDDING EVENT
    ===================================== */

    event: {
        akad: {
            date: "Sabtu, 26 Desember 2026",

            time: "08.00 WIB",

            venue: "Kediaman Mempelai Wanita",

            address:
                "Jl. Kemas Sp. Waras RT 02 RW 010 Mandala, Kel. Tanjung Enim, Kec. Lawang Kidul",

            mapsUrl:
                "https://maps.app.goo.gl/ggV7NdkhX8CuLVoF7?g_st=ic",
        },

        reception: {
            date: "Sabtu, 26 Desember 2026",

            time: "10.00 WIB",

            venue: "Lapangan Sp. Waras",

            address:
                "Jl. Kemas Sp. Waras RT 02 RW 010 Mandala, Kel. Tanjung Enim, Kec. Lawang Kidul",

            mapsUrl:
                "https://maps.app.goo.gl/ggV7NdkhX8CuLVoF7?g_st=ic",
        },
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "The Bride",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "groom",

            label: "The Groom",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,

                y: 67,

                width: 53,
            },
        },

        {
            id: "location",

            label: "Lokasi Akad & Resepsi",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl:
                "https://maps.app.goo.gl/ggV7NdkhX8CuLVoF7?g_st=ic",

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,

                y: 71,

                width: 48,
            },
        },

        /* =====================================
           NEW SECTION - LOVE STORY

           Menggunakan video Canva.
           Ditampilkan sebelum Wedding Gift.
        ===================================== */

        {
            id: "story",

            label: "Our Love Story",

            type: "video",

            video: "/assets/videos/IMG_08.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",
        },

        {
            id: "rsvp",

            label: "RSVP",

            type: "rsvp",
        },

        /* =====================================
           CLOSING VIDEO

           IMG_08 lama dipindah ke IMG_09.
        ===================================== */

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_09.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       GALLERY

       Disabled untuk client ini.
    ===================================== */

    gallery: {
        enabled: false,

        title: "Our Moments",

        description: "",

        images: [] as string[],
    },

    /* =====================================
       NATIVE LOVE STORY

       Tetap disabled karena Love Story
       menggunakan video Canva pada sections.
    ===================================== */

    story: {
        enabled: false,

        title: "Our Love Story",

        items: [] as StoryItem[],
    },

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "story",

                label: "Story",

                icon: "story",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            groom: "couple",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNT
    ===================================== */

    accounts: [
        {
            bank: "BCA",

            number: "6325021873",

            name: "Bunga Wahyu Ningsih",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening atau alamat berikut:",

        address:
            "Jl. Kiemas Sp. Waras Mandala No. 68 RT 02 RW 10, Tanjung Enim",

        recipient: "Bunga Wahyu Ningsih",

        showAddress: true,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl: "https://script.google.com/macros/s/AKfycbztqZKRSLx_DIodhfNGeHlYV9PMK1QtlVrvyjL1rCXJ8-e5jQdQOk45R9PyBvAPAxHq/exec",

        title: "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};