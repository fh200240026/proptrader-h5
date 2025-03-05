export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay',
  PAY_TITLE: 'Pembayaran'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: 'Email',
    PHONE: 'Telepon',
    SIGN_IN: 'Masuk',
    REGISTER: 'Daftar'
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/Email/Telepon',
    WHATSAPP: 'WhatsApp',
    EMAIL: 'Email',
    PHONE: 'Nomor Telepon',
    PASSWORD: 'Kata Sandi',
    NEW_PASSWORD: 'Kata Sandi Baru',
    COUNTRY: 'Negara',
    VERIFICATION_CODE: 'Kirim Kode',
    REFERRER: 'Referensi (Opsional)'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: 'Masuk',
    REGISTER: 'Daftar',
    SUBMIT: 'Kirim',
    OK: 'OK',
    CANCEL: 'Batal',
    CONFIRM: 'Konfirmasi',
    BACK: 'Kembali',
    SEND_CODE: 'Kirim Kode',
    REGISTER_ACCOUNT: 'Daftar Akun',
    START_CHALLENGE: 'Mulai Tantangan',
    START_CHALLENGE_HEADER: 'Mulai Tantangan',
    INSTALL_APP: 'Pasang Aplikasi',
    DOWNLOAD_APP: 'Unduh Aplikasi',
    DOWNLOAD: 'Unduh',
    CONTINUE_BROWSER: 'Lanjutkan menggunakan browser',
    SIGN_IN: 'Masuk',
    REMEMBER_ME: 'Ingat saya',
    INVITE_FRIENDS: 'Undang Teman'
  },
  // 链接文本
  LINKS: {
    REGISTER: 'Daftar',
    FORGOT_PASSWORD: 'Lupa kata sandi',
    BACK: 'Kembali',
    PRIVACY_POLICY: 'Kebijakan Privasi'
  },
  // 选择器标题
  PICKERS: {
    AREA_CODE: 'Pilih Area',
    COUNTRY: 'Pilih Negara',
    LANGUAGE: 'Pilih Bahasa'
  },
  // 页面标题
  TITLES: {
    LOGIN: 'Masuk',
    REGISTER: 'Daftar',
    FORGOT_PASSWORD: 'Lupa Kata Sandi'
  },
  // 表单标签
  LABELS: {
    EMAIL: 'Email',
    PHONE: 'Telepon',
    PASSWORD: 'Kata Sandi'
  },
  // 同意条
  CONSENT: {
    TEXT: 'Saya menyetujui Vebson menggunakan data untuk informasi produk/layanan, penawaran, acara, dan dukungan aplikasi. Anda dapat berhenti berlangganan kapan saja. Untuk detail, silakan lihat'
  },
  // 提示文本
  TIPS: {
    FORGOT_PASSWORD: 'Masukkan alamat email akun Anda untuk mengatur ulang kata sandi.'
  },
  // 优惠券相关文本
  COUPONS: {
    TITLE: 'Kupon Saya',
    REFERRAL: {
      TITLE: 'Kupon Referral',
      FREE: 'Gratis',
      ACCOUNT_SIZE: 'Ukuran Akun',
      COPY_LINK: 'Klik untuk menyalin tautan undangan',
      EMPTY_TEXT: 'Tidak ada kupon yang tersedia'
    },
    LOYALTY: {
      TITLE: 'Kupon Loyalitas',
      TO_BE_USED: 'Akan digunakan'
    },
    VIP: {
      TITLE: 'Kupon VIP',
      TO_BE_USED: 'Akan digunakan'
    }
  },
  ACCOUNT: {
    TITLE: 'Prop Trader Challenge',
    TRADING_CONDITIONS: 'Kondisi Trading',
    ACCOUNT_BALANCE: 'Saldo Akun (USD)',
    FEES: 'Biaya',
    PROFIT_TARGET: 'Target Profit',
    MAX_DAILY_LOSS: 'Kerugian Harian Maksimum',
    MAX_TOTAL_LOSS: 'Kerugian Total Maksimum',
    MIN_TRADING_DAYS: 'Minimal Hari Trading',
    TOTAL_TRADING_PERIOD: 'Total Periode Trading',
    SHOW_ALL: 'Tampilkan semua',
    SHOW_LESS: 'Tampilkan lebih sedikit',
    BUY_ONE_GET_ONE_FREE: 'Beli satu Gratis satu'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: 'Papan Peringkat',
    ALL: 'Semua',
    NAME: 'Nama',
    PROFIT: 'Profit',
    EQUITY: 'Ekuitas',
    ACCOUNT_SIZE: 'Ukuran Akun',
    GAIN: 'Keuntungan %',
    COUNTRY: 'Negara'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: 'Cara Kerjanya',
    HEADER: {
      TITLE: 'Bagaimana Cara Kerja Prop Trader Challenge',
      DESCRIPTION: 'Berhasil melewati Fase Challenge dan Fase Evaluasi untuk menjadi Prop Trader.'
    },
    STEP_1: {
      NUMBER: 'LANGKAH 01',
      TITLE: 'Fase Challenge',
      DESCRIPTION:
        'Vebson Challenge dirancang untuk mendidik trader dan membantu mereka menguasai kebiasaan trading yang efektif. Peserta menunjukkan keterampilan mereka dengan mematuhi Tujuan Trading kami, yang didasarkan pada prinsip manajemen risiko yang penting. Setelah berhasil menyelesaikan Vebson Challenge, trader melanjutkan ke fase evaluasi.',
      RULES: {
        PROFIT: 'Target profit 10%',
        LOSS: 'Batas kerugian 10%',
        TIME: 'Tidak ada batas waktu'
      }
    },
    STEP_2: {
      NUMBER: 'LANGKAH 02',
      TITLE: 'Fase Evaluasi',
      DESCRIPTION:
        'Tahap evaluasi mengkonfirmasi keterampilan trader yang ditunjukkan selama Vebson Challenge. Dalam fase ini, Tujuan Trading disederhanakan, dengan Target Profit dikurangi setengah, sementara Aturan Kerugian Maksimum tetap tidak berubah. Setelah berhasil menyelesaikan, trader diakui sebagai Prop Traders.',
      RULES: {
        PROFIT: 'Target profit 5%',
        LOSS: 'Batas kerugian 10%',
        TIME: 'Tidak ada batas waktu'
      }
    },
    STEP_3: {
      NUMBER: 'LANGKAH 03',
      TITLE: 'Menjadi Prop Trader',
      DESCRIPTION:
        'Dengan berhasil menyelesaikan kedua fase, trader menunjukkan penguasaan mereka dalam trading. Sebagai Prop Trader, mereka diberikan akses ke akun trading bermodal, memungkinkan mereka untuk trading dan mendapatkan profit. Selain itu, Prop Traders berhak mendapatkan pengembalian biaya yang dibayarkan selama fase Challenge.',
      RULES: {
        PROFIT: 'Tidak ada target profit',
        LOSS: 'Batas kerugian 10%',
        REFUND: 'Dapatkan pengembalian dana'
      }
    }
  },
  TRADING_CONDITIONS_INFO: {
    fees: {
      title: 'Biaya',
      message: `Biaya akan dikembalikan kepada Anda bersama dengan reward pertama ketika Anda menjadi VEBSON Trader.`
    },
    profitTarget: {
      title: 'Target Profit',
      message: `Target Profit dalam VEBSON Challenge ditetapkan sebesar 10% dari saldo awal dan 5% dalam Verifikasi. Target profit berarti bahwa trader mencapai profit dalam jumlah posisi tertutup pada akun trading yang ditugaskan kapan saja dalam Periode Trading yang tidak terbatas. Juga, perlu diperhatikan bahwa untuk melanjutkan ke fase berikutnya, semua posisi harus ditutup. Contoh: Jika Anda trading VEBSON Challenge dengan saldo akun $100.000, target profit Anda adalah $10.000 dalam VEBSON Challenge dan kemudian $5.000 dalam Verifikasi.`
    },
    maxDailyLoss: {
      title: 'Kerugian Harian Maksimum',
      message: `Aturan ini juga bisa disebut "stop-loss harian trader". Menurut aturan kami, ini ditetapkan sebesar 5% 
          dari saldo akun awal. Aturan tersebut menyatakan bahwa pada setiap saat dalam sehari [CE(S)T = Waktu 
          Eropa Tengah (Musim Panas)], hasil dari semua posisi tertutup ditambah dengan P/L mengambang yang 
          sedang terbuka (profit/kerugian) tidak boleh mencapai batas kerugian harian yang ditentukan. Rumus perhitungan:
  
          Kerugian harian saat ini = hasil posisi tertutup hari ini + hasil posisi terbuka.
  
          Misalnya, dalam kasus VEBSON Challenge dengan saldo akun awal $200.000, batas 
          Kerugian Harian Maksimum adalah $10.000. Jika Anda kebetulan kehilangan $8.000 dalam perdagangan tertutup Anda, akun Anda 
          tidak boleh turun lebih dari $2.000 hari ini. Juga tidak boleh -$2.000 dalam kerugian mengambang terbuka 
          Anda. Batas ini termasuk komisi dan swap.
  
          Sebaliknya, jika Anda profit $5.000 dalam satu hari, maka Anda dapat kehilangan hingga $15.000, tapi tidak lebih 
          dari itu. Sekali lagi, diingatkan bahwa Kerugian Harian Maksimum Anda juga menghitung perdagangan terbuka Anda. 
          Misalnya, jika dalam satu hari, Anda memiliki perdagangan tertutup dengan kerugian $6.000 dan kemudian Anda membuka perdagangan baru 
          yang masuk ke kerugian mengambang sekitar -$5.700 tetapi berakhir positif pada akhirnya, 
          sayangnya, sudah terlambat. Pada satu saat, kerugian harian Anda adalah -$11.700 pada ekuitas, 
          yang lebih dari kerugian yang diizinkan sebesar $10.000.
  
          Berhati-hatilah karena Kerugian Harian Maksimum direset pada tengah malam CE(S)T! Misalkan suatu hari Anda memiliki 
          profit $4.000. Pada hari yang sama, Anda memiliki posisi terbuka dengan kerugian mengambang saat ini sebesar 
          $13.000. Pada hari ini, kerugian harian maksimum tidak dilanggar. Kerugian harian saat ini adalah $9.000 
          (profit tertutup $4.000 – posisi terbuka $13.000). Namun, jika Anda memegang posisi ini dengan kerugian terbuka 
          $13.000 setelah tengah malam, batas kerugian harian akan dilanggar. Ini karena 
          profit hari sebelumnya tidak dihitung untuk hari baru dan kerugian terbuka $13.000 melebihi kerugian harian maksimum 
          yang diizinkan sebesar $10.000.
  
          Ukuran Kerugian Harian Maksimum memberikan trader cukup ruang untuk trading dan menjamin 
          risiko harian yang jelas didefinisikan kepada investor. Baik trader maupun investor mendapat manfaat dari aturan ini karena 
          nilai akun tidak akan turun di bawah batas. Itulah juga mengapa batas Kerugian Harian Maksimum 
          mencakup kemungkinan kerugian mengambang Anda.
  
          Anda dapat memperoleh wawasan lebih lanjut tentang mengapa aturan ini ada dalam artikel ini.`
    },
    maxTotalLoss: {
      title: 'Kerugian Total Maksimum',
      message: `Aturan ini juga bisa disebut "stop-loss akun". Ekuitas akun trading tidak boleh, pada saat kapan pun selama durasi akun, turun di bawah 90% dari saldo akun awal. Untuk VEBSON Challenge dengan saldo $100.000, ini berarti bahwa ekuitas terendah yang mungkin dari akun bisa $90.000. Sekali lagi, ini adalah jumlah dari posisi tertutup dan terbuka (ekuitas akun, bukan saldo). Logika perhitungannya sama dengan Kerugian Harian Maksimum; satu-satunya perbedaan adalah bahwa ini tidak terbatas pada satu hari tetapi seluruh durasi periode pengujian. Batas ini termasuk komisi dan swap. 10% dari saldo akun awal memberikan trader cukup ruang untuk membuktikan bahwa akunnya cocok untuk investasi. Ini adalah penyangga yang harus menjaga trader tetap dalam permainan bahkan jika ada beberapa kerugian awal. Investor memiliki jaminan bahwa akun trader tidak dapat turun di bawah 90% dari nilainya dalam keadaan apa pun.`
    },
    minTradingDays: {
      title: 'Minimal Hari Trading',
      message: `Untuk memenuhi tujuan ini, Anda harus trading setidaknya 4 hari selama siklus durasi saat ini. Setidaknya satu posisi harus dibuka pada masing-masing hari ini. Hari trading didefinisikan sebagai hari ketika setidaknya satu perdagangan dieksekusi. Jika perdagangan dipegang selama beberapa hari, hanya hari ketika perdagangan dieksekusi yang dianggap sebagai hari trading.`
    },
    tradingPeriod: {
      title: 'Total Periode Trading',
      message: `Ketenangan pikiran sangat penting agar dapat sepenuhnya fokus pada kinerja trading Anda. Kami tidak ingin membuat trader kami berada di bawah tekanan yang tidak perlu dan oleh karena itu, Periode Trading sepenuhnya tidak terbatas. Dengan VEBSON, Anda dapat mengambil waktu sebanyak yang Anda butuhkan untuk mencapai Target Profit Anda.`
    }
  },
  ADD_CHALLENGE: {
    TITLE: 'Tambah Challenge',
    TRADING_ACCOUNT_CURRENCY: 'Mata Uang Akun Trading',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Mata Uang Akun Trading',
      message:
        'Mata uang akun tidak dapat diubah nanti. Penarikan kemudian dapat dikonversi ke mata uang apa pun yang tersedia dalam akun Prop Trader Challenge.'
    },
    COUPON_TEXT: {
      SELECTED_COUPONS: 'Kupon Terpilih ({count})',
      AVAILABLE_COUPONS: '{count} tersedia',
      CHOOSE: 'Pilih'
    },
    ACCOUNT_BALANCE: 'Saldo Akun',
    ACCOUNT_BALANCE_INFO: {
      title: 'Saldo Akun',
      message:
        'Pilih saldo akun yang Anda inginkan. Saldo yang lebih tinggi menawarkan peluang trading yang lebih besar tetapi juga memerlukan investasi awal yang lebih besar.'
    },
    CHALLENGE_TYPE: {
      TITLE: 'Tipe Challenge',
      TWO_PHASE: 'Challenge 2 Fase',
      ONE_PHASE: 'Challenge 1 Fase'
    },
    ACCOUNT_TYPE: 'Tipe Akun',
    ACCOUNT_TYPE_INFO: {
      title: 'Tipe Akun',
      message:
        'Pilih antara VBS Basic (leverage 1:100) dan VBS Pro (leverage 1:30). Akun Pro memungkinkan trading overnight dan trading berita dengan leverage yang lebih konservatif.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'VBS Basic',
        DETAIL: '(Leverage 1:100)'
      },
      PRO: {
        NAME: 'VBS Pro',
        DETAIL: '(Leverage 1:30)'
      }
    },
    PRO_INFO:
      'Dengan tipe akun VBS Pro, Anda dapat memegang trading overnight dan selama akhir pekan. Anda juga dapat trading selama rilis berita. Leverage pada tipe akun Pro adalah 1:30.',
    TERMS_TITLE: 'SYARAT DAN KETENTUAN PROP TRADER (PTC)',
    CONFIRM_BUTTON: 'Konfirmasi & Lanjutkan ke pembayaran',
    BUY_ONE_GET_ONE_FREE: 'Beli satu Gratis satu',
    PROMOTION_INFO: `VBS Free Trial {balance} USD tersedia dengan harga \${price}. Promosi ini hanya tersedia untuk klien yang belum memiliki VBS Free Trial {balance2} USD yang aktif`,
    BUTTON: {
      CONFIRM: 'Konfirmasi & Lanjutkan ke pembayaran'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Perkiraan harga'
    },
    PAYMENT_METHOD: 'Metode Pembayaran',
    COUPON: 'Kupon',
    NO_COUPONS_AVAILABLE: 'Belum ada kupon tersedia',
    PLATFORM: 'Platform',
    TERMS_AND_CONDITIONS: 'Syarat dan Ketentuan',
    BUY_ONE_GET_ONE_TITLE: 'Beli 1 Gratis 1',
    BUY_ONE_GET_ONE_INFO:
      'Pengguna yang berhasil membeli challenge ${amount} akan berhak mendapatkan prop trader challenge ${giftAmount} gratis.'
  },
  PAY_ORDER: {
    TITLE: 'Bayar pesanan',
    STATUS: {
      TITLE: 'Pesanan telah diterima',
      DESCRIPTION:
        'Kami akan mulai memproses Prop Trader Challenge Anda segera setelah kami menerima pembayaran. Kredensial login Anda akan dikirim melalui email dalam waktu 24 jam setelah menerima pembayaran.'
    },
    LABELS: {
      ORDER_NUMBER: 'Nomor pesanan',
      ACCOUNT_SIZE: 'Ukuran Akun',
      ACCOUNT_TYPE: 'Tipe Akun',
      COUPON: 'Kupon',
      TRADING_ACCOUNT_CURRENCY: 'Mata Uang Akun Trading',
      PLATFORM: 'Platform',
      PAYMENT_METHOD: 'Metode Pembayaran'
    },
    VALUES: {
      WALLET: 'Dompet',
      CHOOSE: 'Pilih',
      PLATFORM: 'MT5',
      ACCOUNT_TYPE: 'VBS Basic',
      CURRENCY: 'USD'
    },
    BUTTON: {
      PAY: 'Bayar pesanan'
    },
    SHEETS: {
      WALLET: {
        TITLE: 'Dompet',
        OPTIONS: [
          { label: 'Dompet', value: 'Wallet' },
          { label: 'USDT', value: 'USDT' }
        ]
      },
      COUPON: {
        TITLE: 'Pilih Kupon yang Tersedia',
        EMPTY_TEXT: 'Belum ada kupon tersedia'
      }
    }
  },
  ACCOUNT_LIST: {
    TITLE: 'Akun yang dibeli',
    LABELS: {
      LOGIN: 'Login:',
      BALANCE: 'Saldo:',
      RESULT: 'Hasil:'
    },
    BUTTONS: {
      CREDENTIALS: 'Kredensial',
      DETAIL: 'Detail'
    },
    FILTER: {
      ALL: 'SEMUA',
      FAILED: 'Gagal',
      ONGOING: 'Sedang Berlangsung',
      UNCHALLENGED: 'Belum Ditantang'
    },
    CREDENTIALS_DIALOG: {
      TITLE: 'Kredensial Login',
      LABELS: {
        LOGIN: 'Login:',
        MASTER_PASSWORD: 'Kata Sandi Utama:',
        READ_ONLY_PASSWORD: 'Kata Sandi Hanya-Baca:',
        SERVER: 'Server:'
      },
      BUTTONS: {
        CHANGE: 'UBAH',
        ANDROID: 'Android',
        IOS: 'IOS',
        WEB_TRADING: 'Trading Web'
      },
      SERVER_NAME: 'Vebson-Server',
      PLATFORM: 'MT5',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: 'Ubah Kata Sandi',
        NEW_PASSWORD: 'Kata Sandi Baru',
        CONFIRM_PASSWORD: 'Konfirmasi Kata Sandi',
        PLACEHOLDERS: {
          PASSWORD: 'Silakan masukkan'
        },
        PASSWORD_RULES:
          'Kata sandi harus minimal 8 karakter dan mengandung kombinasi huruf besar dan kecil, angka, dan karakter khusus.',
        CANCEL: 'Batal',
        CONFIRM: 'OK',
        SUCCESS: 'Kata sandi berhasil diubah',
        ERROR: 'Gagal mengubah kata sandi',
        EMPTY_PASSWORD: 'Silakan masukkan kata sandi',
        PASSWORD_MISMATCH: 'Kata sandi tidak cocok',
        INVALID_PASSWORD: 'Kata sandi tidak memenuhi persyaratan'
      }
    },
    ACTIONS: {
      CREDENTIALS: 'Lihat Kredensial',
      DETAIL: 'Lihat Detail'
    }
  },
  ACCOUNT_INTRO: {
    TITLE: 'Pengenalan Akun',
    CHALLENGE: {
      TITLE: 'Prop Trader Challenge',
      DESCRIPTION:
        'Tunjukkan kemampuan trading Anda. Lulus Kursus Evaluasi dan terima Akun Prop Trader!',
      AMOUNT: 'Trading hingga Akun Prop Trader $200.000',
      FEATURES: {
        FEATURE1: 'Kami menyediakan Akun Prop Trader hingga $200.000',
        FEATURE2: 'Buktikan kemampuan trading Anda',
        FEATURE3: 'Analisis Akun Lengkap',
        FEATURE4: 'Aplikasi Premium'
      },
      BUTTON: 'MULAI Prop Trader CHALLENGE'
    },
    FREE_TRIAL: {
      TITLE: 'Uji Coba Gratis',
      DESCRIPTION: 'Kuasai kemampuan Anda',
      AMOUNT: 'Latih trading Anda tanpa risiko apapun',
      FEATURES: {
        FEATURE1: 'Tidak memenuhi syarat untuk Akun Prop Trader',
        FEATURE2: '14 hari',
        FEATURE3: 'Analisis Akun Dasar',
        FEATURE4: 'Aplikasi Terbatas'
      },
      BUTTON: 'COBA GRATIS',
      TIPS: 'Gunakan kesempatan ini untuk merasakan Tujuan Trading kami tanpa risiko apapun. Tetap disiplin dan kelola risiko Anda dengan hati-hati. Uji Coba Gratis 14 hari kami adalah versi singkat dari Prop Trader Challenge sehingga Anda dapat berlatih trading bersama kami. Pantau kinerja Anda di Akun.'
    }
  },
  COMMON: {
    COPY_SUCCESS: 'Berhasil disalin',
    COPY_FAILED: 'Gagal menyalin',
    NO_CONTENT: 'Tidak ada konten untuk disalin',
    NO_DATA: 'Tidak ada data'
  },
  ERRORS: {
    FETCH_PASSWORDS_ERROR: 'Gagal mengambil kata sandi: {message}',
    FETCH_DOWNLOAD_LINKS: 'Gagal mengambil tautan unduhan',
    OPEN_DOWNLOAD_LINK: 'Gagal membuka tautan unduhan',
    DOWNLOAD_LINK_NOT_AVAILABLE: 'Tautan unduhan tidak tersedia',
    DOWNLOAD: {
      FETCH_FAILED: 'Gagal mendapatkan tautan unduhan',
      LINK_NOT_AVAILABLE: 'Tautan unduhan tidak tersedia',
      HANDLE_FAILED: 'Gagal menangani unduhan'
    },
    // 认证相关错误
    AUTH: {
      FAILED: 'Autentikasi gagal, silakan login kembali',
      EXPIRED: 'Autentikasi kedaluwarsa, silakan login kembali',
      UNAUTHORIZED: 'Akses tidak sah, silakan login dengan kredensial yang sesuai'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: 'Login gagal, silakan coba lagi',
      INVALID_CREDENTIALS: 'WhatsApp/email/telepon atau kata sandi tidak valid',
      COMMON: 'Terjadi kesalahan saat login'
    },
    // 注册相关错误
    REGISTER: {
      FAILED: 'Pendaftaran gagal',
      COMMON: 'Terjadi kesalahan saat pendaftaran'
    },
    // 验证码相关错误
    VERIFICATION: {
      SEND_FAILED: 'Gagal mengirim kode verifikasi',
      VERIFY_FAILED: 'Gagal memverifikasi kode'
    },
    // 密码相关错误
    PASSWORD: {
      RESET_FAILED: 'Gagal mengatur ulang kata sandi',
      CHANGE_FAILED: 'Gagal mengubah kata sandi'
    },
    // 账户相关错误
    ACCOUNT: {
      CREATE_FAILED: 'Gagal membuat akun',
      FETCH_FAILED: 'Gagal mengambil informasi akun'
    },
    // 支付相关错误
    PAYMENT: {
      FAILED: 'Pembayaran gagal',
      PROCESS_FAILED: 'Gagal memproses pembayaran'
    },
    // 国家/地区相关错误
    COUNTRY: {
      FETCH_FAILED: 'Gagal mengambil daftar negara'
    },
    // 复制相关错误
    COPY: {
      FAILED: 'Gagal menyalin',
      LINK_FAILED: 'Gagal menyalin tautan'
    },
    // 通用错误
    COMMON: {
      NETWORK_ERROR: 'Terjadi kesalahan jaringan',
      SERVER_ERROR: 'Terjadi kesalahan server',
      UNKNOWN_ERROR: 'Terjadi kesalahan yang tidak diketahui'
    },
    USER: {
      GET_INFO_FAILED: 'Gagal mendapatkan informasi pengguna',
      UPDATE_INFO_FAILED: 'Gagal memperbarui informasi pengguna',
      LOGOUT_FAILED: 'Gagal keluar'
    },
    PERSONAL_INFO: {
      GET_INFO_FAILED: 'Gagal mendapatkan informasi pribadi',
      UPDATE_INFO_FAILED: 'Gagal memperbarui informasi pribadi'
    },
    BALANCE: {
      GET_BALANCE_FAILED: 'Gagal mendapatkan informasi saldo'
    },
    NEXT_LEVEL: {
      FAILED: 'Gagal memasuki level berikutnya',
      NO_LOGIN_ID: 'Gagal mendapatkan informasi akun fase berikutnya'
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: 'Detail Akun',
    TRADER_CHALLENGE: {
      TITLE: 'Challenge',
      LABELS: {
        CHALLENGE_TYPE: 'Tipe Challenge',
        STATUS: 'Status',
        START: 'Mulai',
        ACCOUNT_SIZE: 'Ukuran Akun',
        ACCOUNT_TYPE: 'Tipe Akun',
        CURRENT_PHASE: 'Fase Saat Ini',
        PLATFORM: 'Platform (MT5)',
        LAST_UPDATED: 'Terakhir diperbarui'
      },
      VALUES: {
        CHALLENGE_TYPE: {
          TWO_PHASE: 'Challenge 2 Fase',
          ONE_PHASE: 'Challenge 1 Fase'
        },
        DOWNLOAD: 'Unduh',
        CANCELED: 'Dibatalkan',
        VBS_BASIC: 'VBS Basic',
        CHALLENGE_PHASE: 'Fase Challenge'
      }
    },
    CURRENT_RESULTS: {
      TITLE: 'Hasil Saat Ini',
      LABELS: {
        TODAY_PERMITTED_LOSS: 'Kerugian yang diizinkan hari ini',
        MAX_PERMITTED_LOSS: 'Kerugian maksimum yang diizinkan',
        TODAY_PROFIT: 'Profit hari ini'
      },
      INFO_MESSAGES: {
        TODAY_PERMITTED_LOSS:
          'Nilai ini menunjukkan jumlah buffer kerugian yang diizinkan yang Anda miliki pada hari tertentu, relatif terhadap ekuitas saat ini dari akun Anda.',
        MAX_PERMITTED_LOSS:
          'Nilai ini menunjukkan jumlah total buffer kerugian yang diizinkan yang Anda miliki, relatif terhadap ekuitas saat ini dari akun Anda.',
        TODAY_PROFIT:
          'Nilai ini menunjukkan P/L tertutup dan mengambang Anda yang diukur dari tengah malam CE(S)T.'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: 'Hasil Saat Ini',
      INFO_MESSAGE: 'Informasi grafik hasil trading',
      NO_DATA_MESSAGE:
        'Grafik dan nilai MetriX lainnya akan diperbarui dengan perdagangan tertutup pertama'
    },
    CONSISTENCY_SCORE: {
      TITLE: 'Skor Konsistensi',
      INFO_MESSAGE: 'Informasi skor konsistensi trading',
      SEGMENTS: {
        LOW: '0-30%',
        MEDIUM: '30%-80%',
        HIGH: '80%-100%'
      }
    },
    OBJECTIVES: {
      TITLE: 'Tujuan',
      INFO_MESSAGE: 'Informasi tujuan trading',
      TABLE_HEADERS: {
        TRADING: 'Tujuan\nTrading',
        RESULTS: 'Hasil',
        SUMMARY: 'Ringkasan'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: 'Minimal {days}\nHari Trading',
          PASS: 'LULUS',
          NOT_PASS: 'TIDAK LULUS'
        },
        MAX_DAILY_LOSS: {
          LABEL: 'Kerugian Harian\nMaksimum ${amount}',
          PASS: 'LULUS',
          NOT_PASS: 'TIDAK LULUS'
        },
        MAX_LOSS: {
          LABEL: 'Kerugian Maksimum\n${amount}',
          PASS: 'LULUS',
          NOT_PASS: 'TIDAK LULUS'
        },
        PROFIT_TARGET: {
          LABEL: 'Target Profit\n${amount}',
          PASS: 'LULUS',
          NOT_PASS: 'TIDAK LULUS'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: 'Mulai Fase Evaluasi',
        START_PROP_TRADER_ACCOUNT: 'Mulai Akun Prop Trader Anda'
      }
    },
    STATISTICS: {
      TITLE: 'Statistik',
      INFO_MESSAGE: 'Informasi statistik trading',
      LABELS: {
        EQUITY: 'Ekuitas',
        BALANCE: 'Saldo',
        TRADES: 'Jumlah trading',
        LOTS: 'Lot',
        WIN_RATE: 'Tingkat kemenangan',
        AVG_PROFIT: 'Rata-rata profit',
        AVG_LOSS: 'Rata-rata kerugian',
        AVG_RRR: 'Rata-rata RRR',
        EXPECTANCY: 'Ekspektansi',
        PROFIT_FACTOR: 'Faktor profit',
        SHARPE_RATIO: 'Rasio Sharpe'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          'RRR (Reward-Risk-Ratio) adalah rasio antara rata-rata profit dan rata-rata kerugian dari posisi akun Anda. RRR saja tidak selalu menandakan sistem trading yang menguntungkan jika tidak dipertimbangkan bersama dengan tingkat kemenangan.',
        EXPECTANCY:
          'Ekspektansi memproyeksikan nilai hipotetis dari setiap perdagangan tunggal di masa depan, berdasarkan rasio tingkat kemenangan akun Anda, rasio kerugian dan RRR.',
        PROFIT_FACTOR:
          'Faktor profit adalah rasio profit kotor dibagi dengan kerugian kotor. Jika faktor profit di atas 1, sistem trading menunjukkan profitabilitas. Semakin tinggi faktor profit, semakin baik.',
        SHARPE_RATIO: 'Pengembalian yang disesuaikan dengan risiko berdasarkan hasil harian.'
      }
    },
    TRADING_JOURNAL: {
      TITLE: 'Jurnal Trading',
      INFO_MESSAGE: 'Trading berada dalam waktu platform yang mungkin berbeda dari CE(S)T',
      SEARCH: {
        PLACEHOLDER: 'Masukkan Pencarian'
      },
      SORT: {
        PLACEHOLDER: 'Urutkan berdasarkan Waktu Buka',
        TITLE: 'Urutkan',
        OPTIONS: {
          OPEN_TIME: 'Urutkan berdasarkan Waktu Buka',
          CLOSE_TIME: 'Urutkan berdasarkan Waktu Tutup',
          PROFIT: 'Urutkan berdasarkan Profit'
        }
      },
      LABELS: {
        TICKET: 'Tiket',
        OPEN: 'Buka',
        CLOSE: 'Tutup'
      },
      TABLE_HEADERS: {
        VOLUME: 'Volume',
        SYMBOL: 'Simbol',
        OPEN_PRICE: 'Harga Buka',
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: 'Harga Tutup',
        PROFIT: 'Profit',
        DURATION: 'Durasi'
      }
    },
    DAILY_SUMMARY: {
      TITLE: 'Ringkasan Harian',
      INFO_MESSAGE: 'Ringkasan hasil harian dihitung dalam waktu CE(S)T',
      TABLE_HEADERS: {
        DATE: 'Tanggal',
        TRADES: 'Trading',
        LOTS: 'Lot',
        RESULTS: 'Hasil'
      }
    }
  },
  LOAD_MORE: {
    LOADING: 'Memuat...',
    NO_MORE: 'Tidak ada data lagi',
    SWIPE_MORE: 'Geser ke bawah untuk melihat lebih banyak'
  },
  FREE_TRIAL: {
    TITLE: 'Uji Coba Gratis',
    TRADING_ACCOUNT_CURRENCY: 'Mata Uang Akun Trading',
    TIPS: 'Gunakan kesempatan ini untuk merasakan Tujuan Trading kami tanpa risiko apapun. Tetap disiplin dan kelola risiko Anda dengan hati-hati. Uji Coba Gratis 14 hari kami adalah versi singkat dari Prop Trader Challenge sehingga Anda dapat berlatih trading bersama kami. Pantau kinerja Anda di Akun.',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Mata Uang Akun Trading',
      message:
        'Mata uang akun tidak dapat diubah nanti. Penarikan kemudian dapat dikonversi ke mata uang apa pun yang tersedia dalam akun Uji Coba Gratis.'
    },
    ACCOUNT_BALANCE: 'Saldo Akun',
    ACCOUNT_BALANCE_INFO: {
      title: 'Saldo Akun',
      message: 'Pilih saldo akun yang Anda inginkan untuk akun uji coba gratis Anda.'
    },
    ACCOUNT_TYPE: 'Tipe Akun',
    ACCOUNT_TYPE_INFO: {
      title: 'Tipe Akun',
      message:
        'Pilih antara VBS Basic (leverage 1:100) dan VBS Pro (leverage 1:30). Akun Pro memungkinkan trading overnight dan trading berita dengan leverage yang lebih konservatif.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'VBS Basic',
        DETAIL: '(Leverage 1:100)'
      },
      PRO: {
        NAME: 'VBS Pro',
        DETAIL: '(Leverage 1:30)'
      }
    },
    PRO_INFO:
      'Dengan tipe akun VBS Pro, Anda dapat memegang trading overnight dan selama akhir pekan. Anda juga dapat trading selama rilis berita. Leverage pada tipe akun Pro adalah 1:30.',
    BUTTON: {
      CONFIRM: 'Mulai Uji Coba Gratis'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Perkiraan harga'
    },
    BUY_ONE_GET_ONE_FREE: 'Uji Coba Gratis',
    PROMOTION_INFO: `VBS Free Trial {balance} USD tersedia dengan harga \${price}. Promosi ini hanya tersedia untuk klien yang belum memiliki VBS Free Trial {balance2} USD yang aktif`
  },
  ME: {
    WALLET_CARD: {
      TITLE: 'Saldo Dompet',
      BUTTONS: {
        WITHDRAW: 'Tarik Dana',
        DEPOSIT: 'Setor Dana'
      }
    },
    QUICK_ACTIONS: {
      COUPONS: {
        TITLE: 'Kupon Saya'
      },
      BILLING: {
        TITLE: 'Tagihan Saya'
      }
    },
    PAYOUT_SECTION: {
      TITLE: 'Pembayaran',
      SUBTITLE: 'Siap untuk meminta pembayaran Anda?',
      DESCRIPTION:
        'Silakan klik tombol permintaan pembayaran kemudian lanjutkan untuk mengisi informasi yang diperlukan, tim kami akan menghubungi Anda untuk kemajuan lebih lanjut.',
      BUTTON: 'Minta Pembayaran'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: 'Login:',
        TYPE: 'Tipe',
        AMOUNT: 'Jumlah',
        STATE: 'Status',
        CREATE_TIME: 'Waktu Dibuat:'
      },
      NO_DATA: 'Tidak Ada Data'
    },
    BUTTONS: {
      CHECK: 'Periksa',
      EDIT: 'Edit',
      LOGOUT: 'Keluar',
      DETAILS: 'Detail'
    },
    LOGOUT_DIALOG: {
      TITLE: 'Keluar',
      MESSAGE: 'Apakah Anda yakin ingin keluar?',
      CANCEL: 'Batal',
      CONFIRM: 'Ya'
    },
    PERSONAL_CENTER: {
      TITLE: 'Pusat Pribadi',
      INFORMATION: 'Informasi',
      SECURITY: 'Manajemen Keamanan',
      BANK: 'Bank',
      CONTACT: 'Hubungi kami',
      CONTACT_DESCRIPTION:
        'Tim multibahasa global Vebson siap membantu dan melayani Anda untuk pengalaman trading yang tak tertandingi',
      IB_PROGRAM: 'Program IB',
      SUPPORT_EMAIL: 'support@vebson.com',
      IB_PROGRAME: {
        TITLE: 'Program IB',
        COMMISSION_TITLE: 'Mitra Prop Trader',
        COMMISSION_SUBTITLE: 'Struktur Komisi',
        COMMISSION_CONTENT:
          'Dapatkan komisi hingga 20% yang dibayarkan untuk setiap upaya referral Anda!',
        JOIN_TITLE: 'Bergabung dengan Program Afiliasi Kami',
        JOIN_SUBTITLE: 'Penuhi potensi Anda secara maksimal!',
        JOIN_DESCRIPTION:
          'Membantu trader yang kekurangan modal atau menghadapi hambatan psikologis untuk melepaskan potensi trading mereka melalui Program Afiliasi kami! Sebarkan informasi tentang proyek kami untuk membantu mereka berkembang, dan dapatkan imbalan yang layak untuk itu. Program Afiliasi kami memiliki berbagai tingkatan dan manfaat yang dapat Anda capai secara bertahap. Cukup isi formulir pendaftaran untuk memulai, dan kami akan menghubungi Anda untuk membahas langkah selanjutnya.',
        NOVEMBER_TITLE: 'VEBSON Affiliate November 2024 – meningkatkan taruhannya!',
        NOVEMBER_DESCRIPTION:
          'Untuk memulai, kami meningkatkan komisi Anda sebesar 25% di semua tingkatan hanya untuk November.\nJangan lewatkan kesempatan terbatas ini untuk memaksimalkan penghasilan Anda!',
        COMMISSION_LEVELS: {
          BRONZE: 'Bronze: 8% → Bronze +: 10%',
          SILVER: 'Silver: 10% → Silver +: 12.5%',
          GOLD: 'Gold: 15% → Gold +: 18.75%',
          PLATINUM: 'Platinum: 20% → Platinum +: 25%'
        },
        COMPETITION_TITLE: 'Kompetisi Kinerja',
        COMPETITION_SUBTITLE: 'Hadiah untuk 3 Afiliasi Teratas di Setiap Level:',
        COMPETITION_REWARDS: {
          FIRST: 'Juara 1: 1.080 Poin FTMO',
          SECOND: 'Juara 2: 540 Poin FTMO',
          THIRD: 'Juara 3: 345 Poin FTMO'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONZE+',
            COMMISSION: '8%',
            MONTHLY: 'Komisi Bulanan yang Diperlukan',
            AMOUNT: '€0',
            CHALLENGE: 'Challenge FTMO Gratis',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'SILVER+',
            COMMISSION: '10%',
            MONTHLY: 'Komisi Bulanan yang Diperlukan',
            AMOUNT: '€1.000',
            CHALLENGE: 'Challenge FTMO Gratis',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'GOLD+',
            COMMISSION: '15%',
            MONTHLY: 'Komisi Bulanan yang Diperlukan',
            AMOUNT: '€2.000',
            CHALLENGE: 'Challenge FTMO Gratis',
            CHALLENGE_VALUE: '$50.000'
          },
          PLATINUM: {
            TITLE: 'PLATINUM+',
            COMMISSION: '20%',
            MONTHLY: 'Komisi Bulanan yang Diperlukan',
            AMOUNT: '€5.000',
            CHALLENGE: 'Challenge FTMO Gratis',
            CHALLENGE_VALUE: '$100.000'
          }
        },
        COMMISSIONS_LABEL: 'Komisi',
        REWARD_TITLE: 'Hadiah untuk Setiap Trader Baru yang Anda Rekomendasikan',
        REWARD_DESCRIPTION:
          'Kami akan memberi Anda hadiah untuk setiap trader baru dan organik yang bergabung dengan kami melalui tautan unik Anda.\n\nSetiap klien baru dan organik yang bergabung dengan kami dari tautan referral Anda akan memberi Anda komisi yang sangat besar dari 8% hingga 20% dari harga VEBSON Challenge pertama mereka.',
        LEVELS_TITLE: 'Berbagai tingkat kemitraan',
        LEVELS_DESCRIPTION:
          'Program Afiliasi kami sekarang terdiri dari 4 level yang dapat dicapai setiap bulan dengan mereferensikan trader baru. Setiap level Hadiah memiliki kondisi khusus. Semakin banyak klien yang Anda referensikan setiap bulan, semakin tinggi level yang dapat Anda capai. Setiap level kemudian membawa persentase komisi yang berbeda mulai dari 8% hingga 20%.',
        GET_STARTED_TITLE: 'Siap untuk Memulai?',
        GET_STARTED_DESCRIPTION:
          'Setelah Anda siap, isi pendaftaran untuk menemukan formulir pendaftaran Program Afiliasi kami. Isi formulir dan kirimkan kepada kami. Kami akan segera menghubungi Anda untuk membahas langkah-langkah spesifik dan peluang yang menanti Anda sebagai mitra berharga kami.',
        REGISTER_BUTTON: 'DAFTAR',
        REGISTER_DIALOG: {
          TITLE: 'Pendaftaran',
          FIRST_NAME: {
            LABEL: 'Nama Depan',
            PLACEHOLDER: 'Nama Depan'
          },
          LAST_NAME: {
            LABEL: 'Nama Belakang',
            PLACEHOLDER: 'Nama Belakang'
          },
          BUTTONS: {
            CONFIRM: 'OK',
            CANCEL: 'Batal'
          },
          MESSAGES: {
            REQUIRED_FIELDS: 'Silakan isi semua kolom yang diperlukan',
            SUBMIT_SUCCESS: 'Pendaftaran berhasil dikirim',
            SUBMIT_FAILED: 'Pendaftaran gagal'
          }
        }
      },
      MY_TICKETS: {
        TITLE: 'Tiket Saya',
        REQUEST_NUMBER: 'Nomor Permintaan',
        DESCRIPTION: 'Deskripsi',
        REPLY_CONTENT: 'Konten Balasan',
        CREATE_TIME: 'Waktu Dibuat',
        ADD: 'Tambah',
        ADD_TICKET: 'Tambah Tiket',
        ADD_TICKET_DESCRIPTION: 'Silakan masukkan deskripsi Anda',
        ADD_TICKET_CONFIRM: 'OK',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: 'Silakan masukkan deskripsi'
          },
          SUCCESS: {
            CREATED: 'Tiket berhasil dibuat'
          }
        }
      }
    },
    SECURITY_MANAGEMENT: {
      TITLE: 'Manajemen Keamanan',
      OLD_PASSWORD: 'Kata Sandi Lama',
      NEW_PASSWORD: 'Kata Sandi Baru',
      CONFIRM_PASSWORD: 'Konfirmasi Kata Sandi',
      SAVE: 'Simpan',
      MESSAGES: {
        SUCCESS: {
          PASSWORD_CHANGED: 'Kata sandi berhasil diubah'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: 'Silakan masukkan kata sandi'
          },
          INVALID: {
            PASSWORD: 'Kata sandi harus minimal 8 karakter'
          },
          PASSWORD_MISMATCH: 'Kata sandi tidak cocok',
          CHANGE_FAILED: 'Gagal mengubah kata sandi'
        }
      }
    },
    INFORMATION: {
      TITLE: 'Informasi',
      BASIC_INFORMATION: 'Informasi dasar',
      ID_INFORMATION: 'Informasi ID',
      FIRST_NAME: 'Nama Depan',
      LAST_NAME: 'Nama Belakang',
      GENDER: 'Jenis Kelamin',
      BIRTH_DAY: 'Tanggal Lahir',
      NATIONALITY: 'Kewarganegaraan',
      AREA_CODE: 'Kode Area',
      PHONE_NUMBER: 'Nomor Telepon',
      CARD_TYPE: 'Jenis Kartu',
      ID_NUMBER: 'Nomor ID',
      FRONT_IMAGE: 'Gambar Depan',
      REVERSE_IMAGE: 'Gambar Belakang',
      SAVE: 'Simpan',
      MESSAGES: {
        SUCCESS: {
          INFO_SAVED: 'Informasi berhasil disimpan'
        },
        ERROR: {
          REQUIRED: {
            FIRST_NAME: 'Silakan masukkan nama depan',
            LAST_NAME: 'Silakan masukkan nama belakang',
            GENDER: 'Silakan pilih jenis kelamin',
            BIRTH_DAY: 'Silakan pilih tanggal lahir',
            NATIONALITY: 'Silakan pilih kewarganegaraan',
            AREA_CODE: 'Silakan pilih kode area',
            PHONE_NUMBER: 'Silakan masukkan nomor telepon',
            CARD_TYPE: 'Silakan pilih jenis kartu',
            ID_NUMBER: 'Silakan masukkan nomor ID',
            FRONT_IMAGE: 'Silakan unggah gambar depan',
            REVERSE_IMAGE: 'Silakan unggah gambar belakang'
          },
          SAVE_FAILED: 'Gagal menyimpan informasi'
        },
        NATIONALITY_RESTRICTION:
          'Kami tidak menawarkan layanan kami kepada penduduk dari yurisdiksi tertentu seperti Kanada, Malaysia, Romania, Singapura, Amerika Serikat dan yurisdiksi yang termasuk dalam daftar sanksi FATF dan EU/UN.'
      }
    },
    BANK: {
      TITLE: 'Bank',
      ACCOUNT_TYPE: 'Jenis akun',
      BANK_NAME: 'Nama bank',
      ACCOUNT_NUMBER: 'Nomor rekening',
      ACCOUNT_NAME: 'Nama rekening',
      DIGITAL_CURRENCY_ADDRESS: 'Alamat mata uang digital',
      STATUS: 'Status',
      ADD_BANK_BTN: 'Tambah bank',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: 'Bank berhasil ditambahkan',
          BANK_UPDATED: 'Bank berhasil diperbarui'
        },
        ERROR: {
          ADD_FAILED: 'Gagal menambahkan bank',
          UPDATE_FAILED: 'Gagal memperbarui bank',
          UPDATE_STATE_FAILED: 'Gagal memperbarui status bank'
        }
      },
      STATUS_TEXT: {
        ENABLED: 'Aktifkan',
        DISABLE: 'Nonaktifkan'
      },
      DISABLE_CONFIRM: 'Apakah Anda yakin ingin menonaktifkan rekening bank ini?',
      DIALOG: {
        TITLE: 'Ilustrasi',
        CONFIRM: 'Ya',
        CANCEL: 'Batal'
      },
      ADD_BANK: {
        TITLE: 'Tambah bank',
        ACCOUNT_TYPE: {
          LABEL: 'Jenis akun',
          PLACEHOLDER: 'Silakan pilih'
        },
        CURRENCY: {
          LABEL: 'Mata uang',
          PLACEHOLDER: 'Silakan pilih'
        },
        BANK_NAME: {
          LABEL: 'Nama bank',
          PLACEHOLDER: 'Silakan masukkan nama bank'
        },
        BANK_CODE: {
          LABEL: 'Kode bank',
          PLACEHOLDER: 'Silakan masukkan'
        },
        ACCOUNT_NUMBER: {
          LABEL: 'Nomor rekening',
          PLACEHOLDER: 'Silakan masukkan'
        },
        ACCOUNT_NAME: {
          LABEL: 'Nama rekening',
          PLACEHOLDER: 'Silakan masukkan'
        },
        DIGITAL_CURRENCY_ADDRESS: {
          LABEL: 'Alamat mata uang digital',
          PLACEHOLDER: 'Silakan masukkan alamat mata uang digital'
        },
        IFSC: {
          LABEL: 'IFSC',
          PLACEHOLDER: 'Silakan masukkan IFSC'
        },
        SAVE: 'Simpan',
        ACCOUNT_TYPES: {
          DIGITAL_CURRENCY: 'Mata uang digital',
          BANK_CARD: 'Kartu bank',
          PERFECT_MONEY: 'PerfectMoney'
        }
      }
    },
    PAY_OUT: {
      TITLE: 'Pembayaran',
      DESCRIPTION:
        'Gunakan formulir ini untuk meminta pembayaran baru, kami akan memverifikasi dan menghubungi Anda untuk kemajuan lebih lanjut',
      NOTE_TITLE: 'Akun Trading',
      NOTE: 'Catatan',
      NOTE_1: 'SEMUA TRADING HARUS DITUTUP TERMASUK ORDER TERTUNDA.',
      NOTE_2:
        'Harap tunggu setidaknya 15 menit setelah Anda menutup trading terakhir Anda untuk meminta pembayaran.',
      NOTE_3: 'Jumlah minimum untuk pembayaran yang memenuhi syarat adalah 50.',
      NOTE_4:
        'Tidak dapat trading selama proses penarikan. Anda dapat melanjutkan trading setelah penarikan selesai.',
      TRADING_ACCOUNT: 'Akun Trading',
      PROP_TRADER_ACCOUNT: 'Akun Prop Trader',
      TITLE: 'Pay out',
      DESCRIPTION:
        'Use this form to request a new payout, we will verify and get in touch with you for further advancements',
      NOTE_TITLE: 'Trading Account',
      NOTE: 'Note',
      NOTE_1: 'ALL TRADES MUST BE CLOSED INCLUDING PENDING ORDERS.',
      NOTE_2:
        'Please wait for at least 15 mins after you close your latest trade to request a payout.',
      NOTE_3: 'Minimum amount for an eligible payout is 50.',
      NOTE_4:
        'Cannot trade during the withdrawal process. You can continue trading after the withdrawal is completed.',
      TRADING_ACCOUNT: 'Trading Account',
      PROP_TRADER_ACCOUNT: 'Prop Trader Account',
      SELECT_ACCOUNT: 'Prop Trader Account',
      AVAILABLE_CASH: 'Amount of cash available:',
      SUBMIT: 'Submit',
      MESSAGES: {
        SELECT_ACCOUNT: 'Please select an account',
        SUCCESS: 'Request submitted successfully',
        ERROR: 'Failed to submit request'
      }
    }
  },
  PROMOTIONS: {
    TITLE: 'Promotions',
    PROMOTION: {
      TIME_LABEL: 'Activity time:',
      DETAIL_TITLE: 'Detail'
    },
    DETAIL: {
      PARTICIPATE_BTN: 'Participate now'
    }
  },
  MY_BILLING: {
    TITLE: 'My Billing',
    TABS: {
      ALL: 'ALL',
      WAITING: 'WAITING',
      SUCCESS: 'SUCCESS',
      FAIL: 'FAIL'
    },
    LABELS: {
      PAY: 'Pay',
      PROP_TRADER_CHALLENGE: 'Prop Trader Challenge',
      ACCOUNT_SIZE: 'Account Size',
      PROFORMA_NO: 'Proforma no:',
      DATES: 'Dates:',
      AMOUNT_TO_PAY: 'Amount To Pay',
      ORDER: 'Order',
      ACCOUNT: 'Account'
    },
    BUTTONS: {
      PAY: '$',
      ADD_CHALLENGE: 'Add Challenge'
    }
  },
  MY_COUPONS: {
    TITLE: 'My Coupons',
    TABS: {
      REFERRAL: 'Referral Coupon',
      LOYALTY: 'Loyalty Coupon',
      VIP: 'VIP Coupon'
    },
    STATUS: {
      VALID: 'Valid',
      USED: 'Used',
      EXPIRED: 'Expired'
    },
    LABELS: {
      INVITE_LINK: 'Invite Link:',
      ACCOUNT_SIZE: 'Account Size:',
      EXPIRE_TIME: 'Expire Time:',
      COUPON: 'Coupon',
      NO_DATA: 'No Data'
    },
    DESCRIPTION: {
      REFERRAL:
        'Friend coupon, you can invite friends, and when your friend successfully purchases, both you and your friend will receive friend coupons.',
      LOYALTY:
        'Loyalty reward coupon. VEBSON will evaluate user loyalty and provide coupons to platform loyal users. You may receive coupons in the following cases: challenge failure, giving VEBSON excellent reviews on social media or other platform promotions.',
      VIP: 'VIP exclusive coupon. VEBSON provides strategic cooperation with extensive communities. Clients recommended by VEBSON strategic partners will receive VIP exclusive coupons.'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: 'No push messages yet'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: 'Deposit Record',
    DATE_RANGE: {
      START_TIME: 'Start Time',
      DEADLINE: 'Deadline'
    },
    TABLE: {
      DATE: 'Date',
      CURRENCY: 'Currency',
      AMOUNT: 'Amount',
      STATUS: 'Status'
    },
    BUTTONS: {
      ADD: 'Add'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: 'Add Deposit Funds',
    OPTIONS: {
      USDT: 'USDT-TRC20',
      LOCAL_TRANSFER: 'Local Transfer'
    },
    BUTTONS: {
      SHOW_ALL: 'Show all'
    },
    LOCAL_TRANSFER: {
      TITLE: 'Local Transfer',
      NOTICE:
        'Once you have completed the transfer, please complete the form below and attach a screenshot or photo of your transfer receipt. Please ensure that your full name, account number and transfer amount are clearly displayed on the transfer receipt so that we can process your transfer.',
      BANK_NAME: 'Bank Name',
      ACCOUNT_TITLE: 'Account Title',
      ACCOUNT_NUMBER: 'Account Number',
      TRANSFER_SCREENSHOT: 'Transfer Screenshot',
      UPLOAD_MORE: 'Upload More',
      AMOUNT: 'Please input amount',
      AMOUNT_PLACEHOLDER: 'Please enter',
      EXCHANGE_RATE: 'The current exchange rate is',
      ACTUAL_AMOUNT: 'After the transfer is successful, you will receive',
      MINIMUM_AMOUNT: 'The minimum transfer amount is',
      SUBMIT: 'Submit',
      SUCCESS: 'Submit successfully',
      CONFIRM:
        'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.\nAre you sure you want to give up on this opportunity?',
      ERRORS: {
        SCREENSHOT_REQUIRED: 'Please upload transfer screenshot',
        AMOUNT_REQUIRED: 'Please input amount',
        MINIMUM_AMOUNT: '{minAmount} is the minimum transfer amount',
        MAX_SCREENSHOTS: 'You can upload a maximum of 3 screenshots',
        SUBMIT_FAILED: 'Submit failed'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: 'Various Transfer',
      HOW_TO_DEPOSIT: 'How to deposit',
      NOTICE_ITEMS: {
        STEP_1: '1. Complete the form below and click "submit"',
        STEP_2: '2. You will be redirected to a new window',
        STEP_3: '3. Follow the instructions in the new window to complete the payment'
      },
      AMOUNT: {
        LABEL: 'Please input amount',
        PLACEHOLDER: 'The minimum deposit amount is {minAmount} USD'
      },
      EXCHANGE_RATE: 'Exchange Rate',
      REAL_AMOUNT: 'Real Amount',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: 'Submit',
      ERRORS: {
        AMOUNT_REQUIRED: 'Please input amount',
        MINIMUM_AMOUNT: 'The minimum deposit amount is {minAmount} USD'
      },
      SUCCESS: 'Submit successfully',
      FAILED: 'Submit failed'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: 'Withdraw Record',
    DATE_RANGE: {
      START_TIME: 'Start Time',
      DEADLINE: 'Deadline'
    },
    TABLE: {
      DATE: 'Date',
      ACCOUNT_NO: 'Account No',
      AMOUNT: 'Amount',
      STATUS: 'Status',
      USDT_ADDRESS: 'USDT Address'
    },
    BUTTONS: {
      ADD: 'Add'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: 'Add Withdraw Funds',
    ACCOUNT: {
      LABEL: 'Account',
      PLACEHOLDER: 'Please select account'
    },
    AMOUNT: {
      LABEL: 'Please input amount',
      PLACEHOLDER: 'Please enter withdraw amount'
    },
    EXCHANGE_RATE: 'Exchange Rate',
    REAL_AMOUNT: 'Real Amount',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    SUBMIT: 'Submit',
    SUCCESS: 'Withdraw request submitted successfully',
    FAILED: 'Withdraw request failed',
    ERRORS: {
      AMOUNT_REQUIRED: 'Please input amount',
      MINIMUM_AMOUNT: `The minimum withdraw amount is {minAmount} USD`,
      PLEASE_SELECT_CURRENCY: 'Please select currency'
    }
  },
  FAQ: {
    TITLE: 'Frequently Asked Questions',
    SEARCH_PLACEHOLDER: 'Please enter your question'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: 'Network connection restored',
      OFFLINE: 'Network connection lost, some features may be unavailable',
      OFFLINE_LIMITED: 'You are currently offline, some features are limited',
      REDIRECT_HOME: 'Network connection lost, redirecting to home page',
      OPERATION_FAILED: 'Network connection lost, operation cannot be completed',
      CHECK_SETTINGS: 'Network connection error, please check your network settings',
      REQUEST_FAILED: 'Network connection error, request failed',
      SLOW: 'Network is slow, please wait...',
      TIMEOUT: 'Network timeout, please try again',
      CHUNK_LOAD_FAILED: 'Failed to load resources, please check your network',
      RETRY: 'Retry'
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT:
      'Get the best trading experience with our mobile app. Download now for enhanced features and seamless trading on the go.',
    ERRORS: {
      FETCH_FAILED: 'Failed to get download link',
      LINK_NOT_AVAILABLE: 'Download link not available',
      HANDLE_FAILED: 'Failed to handle download'
    }
  },
  PRIVACY_POLICY: {
    TITLE: 'Privacy Policy',
    CONTENT: {
      LOADING_ERROR: 'Failed to load privacy policy content'
    }
  },
  GUIDE: {
    STEP01: {
      TITLE: 'Prop Trader',
      DESC: 'Prop Trader is a forex trading evaluation platform with [[highlight]]the lowest participation funds in the world[[/highlight]], helping traders obtain funding accounts through evaluation challenges.',
      NEXT_BTN: 'Next',
      LI01: 'Reward up to 80% of simulated profits',
      LI02: 'Refundable Fees',
      LI03: 'Performance Coaching Sessions',
      LI04: 'All - Trading Tools & Services'
    },
    STEP02: {
      TITLE: 'Easy Participation',
      DESC: 'Users only need to pay the minimum challenge fee of [[highlight]]$19.8, which has a lower threshold than other trading platforms and does not require any capital loss[[/highlight]]',
      NEXT_BTN: 'Next',
      DESC1:
        'These include – Profit Target，Maximum Daily Loss, Maximum Loss，Minimum trading days',
      CARD_STEP_01: 'STEP 01',
      CARD_STEP_01_TITLE: 'Challenge Phase',
      CARD_STEP_LI_01: 'Profit target 10%',
      CARD_STEP_LI_02: 'Maximum Loss 10%',
      CARD_STEP_LI_03: 'Maximum Daily Loss 5%',
      CARD_STEP_LI_04: 'Minimum trading days 4',
      CARD_STEP_02: 'STEP 02',
      CARD_STEP_02_TITLE: 'Evalution Phase',
      CARD_STEP_02_LI_01: 'Profit target 5%'
    },
    STEP03: {
      TITLE: 'High Pass Rate',
      DESC: '[[highlight]]80%[[/highlight]] of traders pass the second stage challenge to get [[highlight]]up to $200,000[[/highlight]] in funding.',
      NEXT_BTN: 'Next',
      BTN: 'Start',
      CARD_STEP_03: 'STEP 03',
      CARD_TITLE: 'Become An Prop Trader',
      CARD_LI_01: 'No profit target',
      CARD_LI_02: 'Maximum Loss 10%',
      CARD_LI_03: 'Maximum Daily Loss 5%',
      CARD_LI_04: 'Get refund'
    },
    STEP04: {
      TITLE: 'Convenient Payment Options',
      DESC: 'All payments can be requested through Rise, supporting up to 4 payment methods, [[highlight]]Easypaisa, JazzCash, USDT, local bank transfer[[/highlight]]',
      NEXT_BTN: 'Next'
    },
    STEP05: {
      TITLE: 'Highly Recognized by Users',
      DESC: 'Join the choice of over [[highlight]]100,000 traders[[/highlight]] worldwide.',
      APPLY_BTN: 'Apply Now'
    }
  },
  MENU: {
    HOME: 'Home page',
    LANGUAGE: 'Language',
    ACCOUNT: 'Accounts Overview',
    PERSONAL: 'Personal Center',
    ACADEMY: 'Academy',
    LEADERBOARD: 'Leaderboard',
    FAQ: 'FAQS',
    LOGOUT: 'Logout',
    PROMOTIONS: 'Promotions',
    BILLING: 'Billing'
  },
  HOME: {
    BANNER: {
      TITLE: 'Your Skills.Big Profit',
      DESC: 'Master your trading skills to get up to a $200,000 account and up to 80% of your simulated profits.No need for principal. Trade with our funds.',
      TRADERS: 'Traders',
      REVIEWS: 'Reviews',
      ACHIEVABLE: 'Achievable',
      PROFIT_TARGET: 'Profit Targets',
      HIGH_SUCCESS: 'High success rate',
      UP_TO: 'Up to',
      SIMULATED_FUNDS: 'Simulated Funds',
      START_FROM: 'Start from only',
      START_FROM_ONLY: 'Start from only $19.8',
      VEBSON_LTD: 'Vebson Ltd',
      REVIEWS70_GREAT: 'Reviews70 Great'
    },
    ACCOUNTSIZE: {
      TITLE: 'Choose Your Account Size',
      CHALLENGE2: '2 Phase Challenge',
      CHALLENGE2_TITLE: '2-step Evaluation Process',
      CHALLENGE1: '1 Phase Challenge',
      CHALLENGE1_TITLE: '1-step Evaluation Process',
      FREE: 'Free Trial',
      FREE_TITLE: 'An abridged version of an Challenge',
      DESC2:
        'We designed a 2-step Evaluation Process based on certain Trading Objectives.These include – Profit Target，Maximum Daily Loss,Maximum Loss，Minimum trading days',
      DESC1:
        'The 1 Phase Challenge is a straightforward model designed to help traders achieve funded account status with clear rules and minimal hurdles. This program emphasizes discipline and consistency, providing traders with tools to succeed.',
      DESC_FREE:
        'We offer a Free Trial account, which is an abridged version of an Challenge. The purpose of the Free Trial is to serve our new clients to see how it works and assess their trading skills to see if they have what it takes to pass an Challenge and Verification.',
      START: 'Start',
      CHALLENGE_NOW: 'Challenge Now',
      STEP: 'Step',
      TRADING_CONDITION: 'Trading conditions',
      CHALLENGE: 'Challenge',
      TOAST: 'The functionality is still being improved',
      CHAT: 'Live Chat'
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Prop Trader Challenge',
    TRADING_CONDITION: 'Trading Conditions',
    ACCOUNT_BALANCE: 'Account Balance（USD）',
    STEP_01: 'Step 01',
    STEP_02: 'Step 02',
    STEP_03: 'Step 03',
    FEES: 'Fees',
    PROFIT_TARGET: 'Profit Target',
    MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
    MAX_TOTAL_LOSS: 'Maximum Total Loss {percent}',
    MIN_TRADING_DAYS: 'Minimum Trading Days',
    TOTAL_TRADING_PERIOD: 'Total Trading Period',
    CHALLENGE: 'Challenge'
  },
  STEP: {
    TITLE: 'How the Prop Trader Challenge Works',
    DESC: 'Successfully pass the Challenge Phase and Evaluation Phase to become an Prop Trader.',
    DESC_PHASE_ONE: 'Successfully pass the Challenge Phase to become an Prop Trader.',
    STEP: 'Step 0',
    STEP_01: {
      PROFIT_TARGET: 'Profit target {percent}',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Minimum trading days {days}'
    },
    STEP_02: {
      PROFIT_TARGET: 'Profit target {percent}',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Minimum trading days {days}'
    },
    STEP_03: {
      PROFIT_TARGET: 'No profit target',
      MAX_LOSS: 'Maximum Loss {percent}',
      MAX_DAILY_LOSS: 'Maximum Daily Loss {percent}',
      MIN_TRADING_DAYS: 'Get refund'
    },
    CHALLENGE_PHASE: 'Challenge Phase',
    CHALLENGE_PHASE_DESC:
      'The Vebson Challenge is designed to educate traders and help them master effective trading habits. Participants showcase their skills by adhering to our Trading Objectives, which are based on essential risk management principles. Upon successfully completing the Vebson Challenge, traders advance to the evaluation phase.',
    EVALUATION_PHASE: 'Evaluation Phase',
    EVALUATION_PHASE_DESC:
      'The evaluation stage confirms the skills traders showcased during the Vebson Challenge. In this phase, the Trading Objectives are simplified, with the Profit Target reduced by half, while the Maximum Loss Rules remain unchanged. Upon successful completion, traders are recognized as Prop Traders.',
    BECOME_PROP_TRADER: 'Become An Prop Trader',
    BECOME_PROP_TRADER_DESC:
      'By successfully completing both phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
    BECOME_PROP_TRADER_DESC_PHASE_ONE:
      'By successfully completing challenge phases, traders demonstrate their mastery of trading. As a Prop Trader, they are granted access to a funded trading account, allowing them to trade and earn profits. Additionally, Prop Traders are eligible for a refund of the fee paid during the Challenge phase.',
    CHALLENGE: 'Challenge'
  },
  // 正尝试唤起app，请稍等
  LOADINGSTR: 'We are trying to activate the app. Please wait a moment.',
  ORIGIN_IFRAME: {
    PAY: 'pay',
    DEPOSIT: 'deposit',
    CANCEL: 'Cancel',
    CONFIRM_BTN: 'Sure',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.\n Are you sure you want to give up on this opportunity?'
    }
  },
  CONTINUE_DIALOG: {
    TITLE: '80% of your trading profits',
    MESSAGE:
      'Once you successfully complete the challenge and earn profits, you can receive 80% of your trading profits plus a full refund of your challenge fee.',
    QUESTION: 'Are you sure you want to give up on this opportunity?',
    CONTINUE: 'Continue',
    LEAVE: 'Leave'
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: 'Language changed successfully',
      UPDATE_SUCCESSFUL: 'Update successful!'
    },
    LOADING: {
      CHANGING_LANGUAGE: 'Changing language...',
      UPDATING: 'Updating...'
    },
    UPDATE: {
      TITLE: 'Update Available',
      MESSAGE: 'A new version is available. Would you like to update now?',
      UPDATE_NOW: 'Update Now',
      LATER: 'Later',
      LATER_HINT: 'You can restart the app to update at any time'
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Prop Trader',
    RATING: '4.7',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '100,000+ Traders',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: 'Profit Targets'
    },
    SUCCESS_RATE: {
      VALUE: '80%',
      LABEL: 'High success rate'
    },
    SIMULATED_FUNDS: {
      PREFIX: 'up to',
      VALUE: '$200,000',
      LABEL: 'Simulated Funds'
    },
    EASY_ACCESS: {
      VALUE_LINE1: 'Easy',
      VALUE_LINE2: 'Access',
      LABEL_LINE1: 'Start from',
      LABEL_LINE2: '$19.80 only'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: 'Step 01',
      STEP_02: 'Step 02',
      STEP_03: 'Step 03'
    },
    PHASES: {
      CHALLENGE: 'Challenge Phase',
      EVALUATION: 'Evaluation Phase',
      BECOME_TRADER: 'Become An Prop Trader'
    },
    VALUES: {
      FREE: 'Free',
      REFUNDABLE: 'Refundable',
      UNLIMITED: 'Unlimited',
      NOT_APPLICABLE: '-'
    },
    TITLES: {
      FEES: 'Fees',
      PROFIT_TARGET: 'Profit Target',
      MAX_DAILY_LOSS: 'Max Daily Loss',
      MAX_TOTAL_LOSS: 'Max Total Loss',
      MIN_TRADING_DAYS: 'Min Trading Days',
      TRADING_PERIOD: 'Total Trading Period',
      MAXIMUM_DAILY_LOSS: 'Maximum Daily Loss',
      MAXIMUM_TOTAL_LOSS: 'Maximum Total Loss',
      MINIMUM_TRADING_DAYS: 'Minimum Trading Days'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: 'Buy one Get one Free'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: 'New users only!',
      DESC: 'The $1,000 funded account is now available for just',
      CURRENT_PRICE: '$ 2.99',
      ORIGINAL_PRICE: '$28.00',
      BUTTON: 'Challenge now',
      NOTE: 'Only limited to one-time use'
    },
    FIRST2000: {
      DESC: 'The $2,000 Challenge is now available for just $19.8',
      NOTE: "Only the first purchase of Vebson's $2000 Challenge is eligible",
      BUTTON: 'Start now'
    },
    FREE_TRIAL: {
      TITLE: 'Enjoy your free trial account',
      SUBTITLE: 'get a coupon for',
      DISCOUNT: '20% off discount',
      COUPON_OFF: 'off',
      BUTTON: 'Start now'
    },
    BUY_ONE_GET_ONE: {
      TITLE: 'Buy one get one',
      SUBTITLE_1: 'Free Prop Challenge of',
      SUBTITLE_UP_TO: 'up to',
      SUBTITLE_2: 'to be given away',
      AMOUNT: '$10,000',
      BUTTON: 'Start now'
    },
    FREE_1000: {
      BUTTON: 'Challenge Now'
    },
    RETRY_20_OFF: {
      TITLE: 'Hey there!',
      SUBTITLE_1: "Don't be discouraged!",
      SUBTITLE_2: 'We are giving you a',
      DISCOUNT: '20% off discount',
      SUBTITLE_3: 'coupon',
      SUBTITLE_4: 'to have another try',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: 'off',
      COUPON_TIP: '*This validity period is 7 days. Only applicable to products $500 and above.',
      BUTTON: 'Use Now'
    },
    WIN_20_OFF: {
      TITLE: 'Congratulations!',
      SUBTITLE: "You've won a 20% off discount coupon",
      COUPON_NUMBER: '20%',
      COUPON_OFF: 'off',
      BUTTON: 'Use Now'
    },
    FREE_CHALLENGE: {
      TITLE: 'Congratulations!',
      BUTTON: 'Start now'
    }
  },
  // TabBar相关文本
  TABBAR: {
    HOME: 'Home',
    ACCOUNT: 'Account',
    CHAT: 'Chat',
    PROMOTIONS: 'Promotions'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: 'Processing',
      DESCRIPTION:
        'The payment is being processed, the estimated waiting time is [[highlight]]{count}s[[/highlight]]',
      TIP: 'You may also view the payment status at the order page.',
      PROCEED_BTN: 'Proceed Now'
    },
    COMPLETED: {
      STATUS: 'Payment Completed',
      DESCRIPTION: `Congratulations! Payment is successful. You will automatically be redirected in [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Proceed Now'
    },
    FAILED: {
      STATUS: 'Payment Failed',
      DESCRIPTION: `Unfortunately, your payment failed. Please try again. You will automatically be redirected in [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Proceed Now'
    }
  },
  PAYOUT_DETAIL: {
    TITLE: 'Details',
    LOGIN: 'Login:',
    TYPE: 'Type',
    AMOUNT: 'Amount',
    STATE: 'State',
    CREATE_TIME: 'Create Time:'
  }
}

// 枚举文本映射
export const ENUMS = {
  ACCOUNT_TYPE: {
    DIGITAL_CURRENCY: 'Digital currency',
    BANK_CARD: 'Bank card',
    PERFECT_MONEY: 'PerfectMoney'
  },
  BANK_STATE: {
    ENABLED: 'Enable',
    DISABLED: 'Disable'
  },
  CARD_TYPE: {
    ID_CARD: 'ID Card',
    PASSPORT: 'Passport'
  },
  GENDER: {
    MALE: 'Male',
    FEMALE: 'Female'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: 'Pending Basic Info',
    PENDING_KYC: 'Pending KYC',
    REVIEWING: 'Reviewing',
    COMPLETED: 'Completed'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: 'Ongoing',
    FAILED: 'Failed',
    CANCELED: 'Canceled'
  },
  WITHDRAW_TYPE: {
    REWARD: 'Reward',
    COMMISSION: 'Commission'
  },
  TRADING_JOURNAL_SORT: {
    OPEN_TIME_ASC: 'Open Time ↑',
    OPEN_TIME_DESC: 'Open Time ↓',
    ORDER_TYPE_ASC: 'Order Type ↑',
    ORDER_TYPE_DESC: 'Order Type ↓',
    VOLUME_ASC: 'Volume ↑',
    VOLUME_DESC: 'Volume ↓',
    CLOSE_TIME_ASC: 'Close Time ↑',
    CLOSE_TIME_DESC: 'Close Time ↓',
    PROFIT_ASC: 'Profit ↑',
    PROFIT_DESC: 'Profit ↓',
    DURATION_ASC: 'Duration ↑',
    DURATION_DESC: 'Duration ↓'
  }
}

export default {
  ...TEXTS,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
