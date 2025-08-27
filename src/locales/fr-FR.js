export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay',
  PAY_TITLE: 'Payer'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: 'Email',
    PHONE: 'Téléphone',
    SIGN_IN: 'Se connecter',
    REGISTER: "S'inscrire"
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/Email/Téléphone',
    WHATSAPP: 'WhatsApp',
    EMAIL: 'Email',
    PHONE: 'Numéro de téléphone',
    PASSWORD: 'Mot de passe',
    NEW_PASSWORD: 'Nouveau mot de passe',
    COUNTRY: 'Pays',
    VERIFICATION_CODE: 'Envoyer le code',
    REFERRER: 'Parrain (Optionnel)'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: 'Connexion',
    REGISTER: "S'inscrire",
    HOME: 'Accueil',
    SUBMIT: 'Soumettre',
    OK: 'OK',
    CANCEL: 'Annuler',
    CONFIRM: 'Confirmer',
    BACK: 'Retour',
    SEND_CODE: 'Envoyer le code',
    REGISTER_ACCOUNT: 'Créer un compte',
    START_CHALLENGE: 'Commencer le défi',
    START_CHALLENGE_HEADER: 'Commencer le défi',
    INSTALL_APP: "Installer l'application",
    DOWNLOAD_APP: "Télécharger l'application",
    DOWNLOAD: 'Télécharger',
    CONTINUE_BROWSER: 'Continuer avec le navigateur',
    SIGN_IN: 'Se connecter',
    REMEMBER_ME: 'Se souvenir de moi',
    INVITE_FRIENDS: 'Inviter des amis',
    COPY: 'Copier',
    RESET: 'Réinitialiser',
    BACK: 'Retour',
    REFRESH: 'Rafraîchir',
    CREDENTIALS: 'Identifiants',
    LOGIN_INFO: 'Login Info',
    CHALLENGE_PHASE_CERTIFICATE: 'Certificat de la phase de défi',
    EVALUATION_PHASE_CERTIFICATE: "Certificat de la phase d'évaluation",
    CHALLENGE_PHASE_RESULT: 'Résultat de la phase de défi',
    EVALUATION_PHASE_RESULT: "Résultat de la phase d'évaluation"
  },
  // 链接文本
  LINKS: {
    REGISTER: "S'inscrire",
    FORGOT_PASSWORD: 'Mot de passe oublié',
    BACK: 'Retour',
    PRIVACY_POLICY: 'Politique de confidentialité'
  },
  // 选择器标题
  PICKERS: {
    AREA_CODE: 'Sélectionner la région',
    COUNTRY: 'Sélectionner le pays',
    LANGUAGE: 'Sélectionner la langue',
    REGISTER_TYPE: "Sélectionner le type d'inscription"
  },
  // 页面标题
  TITLES: {
    LOGIN: 'Connexion',
    REGISTER: 'Inscription',
    FORGOT_PASSWORD: 'Mot de passe oublié'
  },
  // 表单标签
  LABELS: {
    EMAIL: 'Email',
    PHONE: 'Téléphone',
    PASSWORD: 'Mot de passe'
  },
  // 同意条
  CONSENT: {
    TEXT: "Je consens à ce que V Prop Trader utilise mes données pour des informations sur les produits/services, offres, événements et support d'application. Vous pouvez vous désabonner à tout moment. Pour plus de détails, veuillez consulter notre"
  },
  // 提示文本
  TIPS: {
    FORGOT_PASSWORD:
      "Saisissez l'adresse email de votre compte pour réinitialiser votre mot de passe."
  },
  // 优惠券相关文本
  COUPONS: {
    TITLE: 'Mes coupons',
    REFERRAL: {
      TITLE: 'Coupon de parrainage',
      FREE: 'Gratuit',
      ACCOUNT_SIZE: 'Taille du compte',
      COPY_LINK: "Cliquez pour copier le lien d'invitation",
      EMPTY_TEXT: 'Aucun coupon disponible'
    },
    LOYALTY: {
      TITLE: 'Coupon de fidélité',
      TO_BE_USED: 'À utiliser'
    },
    VIP: {
      TITLE: 'Coupon VIP',
      TO_BE_USED: 'À utiliser'
    }
  },
  ACCOUNT: {
    TITLE: 'Défi Prop Trader',
    TRADING_CONDITIONS: 'Conditions de trading',
    ACCOUNT_BALANCE: 'Solde du compte (USD)',
    FEES: 'Frais',
    PROFIT_TARGET: 'Objectif de profit',
    MAX_DAILY_LOSS: 'Perte quotidienne maximale',
    MAX_TOTAL_LOSS: 'Perte totale maximale',
    MIN_TRADING_DAYS: 'Jours de trading minimum',
    TOTAL_TRADING_PERIOD: 'Période totale de trading',
    SHOW_ALL: 'Afficher tout',
    SHOW_LESS: 'Afficher moins',
    BUY_ONE_GET_ONE_FREE: 'Un acheté, un offert'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: 'Classement',
    DESCRIPTION: 'Aperçu des comptes Prop Trader les plus rentables actuellement.',
    ALL: 'Tous',
    NAME: 'Nom',
    PROFIT: 'Profit',
    EQUITY: 'Équité',
    ACCOUNT_SIZE: 'Taille du compte',
    GAIN: 'Gain %',
    COUNTRY: 'Pays'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: 'Comment ça marche',
    HEADER: {
      TITLE: 'Comment fonctionne le défi Prop Trader',
      DESCRIPTION:
        "Réussissez la Phase de Défi et la Phase d'Évaluation pour devenir un Prop Trader."
    },
    STEP_1: {
      NUMBER: 'ÉTAPE 01',
      TITLE: 'Phase de Défi',
      DESCRIPTION:
        "Le Défi V Prop Trader est conçu pour former les traders et les aider à maîtriser des habitudes de trading efficaces. Les participants démontrent leurs compétences en respectant nos Objectifs de Trading, qui sont basés sur des principes essentiels de gestion des risques. Après avoir réussi le Défi V Prop Trader, les traders passent à la phase d'évaluation.",
      RULES: {
        PROFIT: 'Objectif de profit 10%',
        LOSS: 'Limites de perte 10%',
        TIME: 'Pas de limite de temps'
      }
    },
    STEP_2: {
      NUMBER: 'ÉTAPE 02',
      TITLE: "Phase d'Évaluation",
      DESCRIPTION:
        "La phase d'évaluation confirme les compétences que les traders ont démontrées pendant le Défi V Prop Trader. Dans cette phase, les Objectifs de Trading sont simplifiés, avec l'Objectif de Profit réduit de moitié, tandis que les Règles de Perte Maximale restent inchangées. Après une réussite, les traders sont reconnus comme Prop Traders.",
      RULES: {
        PROFIT: 'Objectif de profit 5%',
        LOSS: 'Limites de perte 10%',
        TIME: 'Pas de limite de temps'
      }
    },
    STEP_3: {
      NUMBER: 'ÉTAPE 03',
      TITLE: 'Devenir un Prop Trader',
      DESCRIPTION:
        'En réussissant les deux phases, les traders démontrent leur maîtrise du trading. En tant que Prop Trader, ils ont accès à un compte de trading financé, leur permettant de trader et de gagner des profits. De plus, les Prop Traders sont éligibles à un remboursement des frais payés pendant la phase de Défi.',
      RULES: {
        PROFIT: "Pas d'objectif de profit",
        LOSS: 'Limites de perte 10%',
        REFUND: 'Obtenir un remboursement'
      }
    }
  },
  TRADING_CONDITIONS_INFO: {
    fees: {
      title: 'Frais',
      message:
        'Les frais vous sont remboursés avec la première récompense lorsque vous devenez un Trader V Prop.',
      message_two:
        'Les frais vous sont remboursés avec la première récompense lorsque vous devenez un Trader V Prop.',
      message_instant: `Les frais d'évaluation ne sont pas remboursables.`,
      message_climber: `Tous les frais du programme Climber ne sont pas remboursables. Vous ne recevrez un remboursement des frais de défi qu'une fois arrivé au stade financé.`
    },
    profitTarget: {
      title: 'Objectif de Profit',
      message:
        "L'objectif de profit dans un Défi V Prop Trader est fixé à 10 % du solde initial. Un objectif de profit signifie qu'un trader atteint un profit dans la somme des positions clôturées sur le compte de trading assigné à tout moment pendant la période de trading illimitée. Veuillez également noter que pour passer à la phase suivante, toutes les positions doivent être clôturées. Par exemple : si vous tradez un Défi V Prop Trader avec un solde de compte de 100 000 $, votre objectif de profit est de 10 000 $ dans un Défi V Prop Trader.",
      message_two:
        "L'objectif de profit dans un Défi V Prop Trader est fixé à 10 % du solde initial et à 5 % dans l'Évaluation. Un objectif de profit signifie qu'un trader atteint un profit dans la somme des positions clôturées sur le compte de trading assigné à tout moment pendant la période de trading illimitée. Veuillez également noter que pour passer à la phase suivante, toutes les positions doivent être clôturées. Par exemple : si vous tradez un Défi V Prop Trader avec un solde de compte de 100 000 $, votre objectif de profit est de 10 000 $ dans un Défi V Prop Trader, puis de 5 000 $ dans la Vérification.",
      message_instant: `L'objectif de profit dans un Défi V Prop Trader est fixé à 10 % du solde initial et à 5 % dans l'Évaluation. Un objectif de profit signifie qu'un trader atteint un profit dans la somme des positions clôturées sur le compte de trading assigné à tout moment pendant la période de trading illimitée. Veuillez également noter que pour passer à la phase suivante, toutes les positions doivent être clôturées. Par exemple : si vous tradez un Défi V Prop Trader avec un solde de compte de 100 000 $, votre objectif de profit est de 10 000 $ dans un Défi V Prop Trader, puis de 5 000 $ dans la Vérification.`,
      message_climber: `L'objectif de profit dans un Défi V Prop Trader est fixé à 5 % du solde initial et à 5 % dans l'Évaluation. Un objectif de profit signifie qu'un trader atteint un profit dans la somme des positions clôturées sur le compte de trading assigné à tout moment pendant la période de trading illimitée. Veuillez également noter que pour passer à la phase suivante, toutes les positions doivent être clôturées. Par exemple : si vous tradez un Défi V Prop Trader avec un solde de compte de 10 000 $, votre objectif de profit est de 500 $ dans un Défi V Prop Trader, puis de 500 $ dans la Vérification.`,
      message_dynamic:
        "L'objectif de profit dans un Défi V Prop Trader est fixé à {targetRate}% du solde initial. Un objectif de profit signifie qu'un trader atteint un profit dans la somme des positions clôturées sur le compte de trading assigné à tout moment pendant la période de trading illimitée. Veuillez également noter que pour passer à la phase suivante, toutes les positions doivent être clôturées. Par exemple : si vous tradez un Défi V Prop Trader avec un solde de compte de 100 000 $, votre objectif de profit est de ${targetAmount} dans un Défi V Prop Trader."
    },
    maxDailyLoss: {
      title: 'Perte Quotidienne Maximale',
      message:
        "Cette règle peut également être appelée \"stop-loss quotidien du trader\". Selon nos règles, cela est fixé à 4% du solde initial du compte. La règle stipule qu'à tout moment de la journée [CE(S)T = Heure d'Europe centrale (été)], le résultat de toutes les positions clôturées en somme avec les P/L flottants (profits/pertes) actuellement ouverts ne doit pas atteindre la limite de perte quotidienne déterminée. La formule de calcul :<br/>Perte quotidienne actuelle = résultats des positions clôturées ce jour + résultat des positions ouvertes.<br/>Par exemple, dans le cas d'un V Prop Trader Challenge avec un solde initial de compte de 200 000 $, la limite de Perte Quotidienne Maximale est de 8 000 $. Si vous perdez 6 000 $ dans vos trades clôturés, votre compte ne doit pas diminuer de plus de 2 000 $ ce jour-là. Il ne doit pas non plus atteindre -2 000 $ dans vos pertes flottantes ouvertes. La limite inclut les commissions et les swaps.<br/>Inversement, si vous gagnez 5 000 $ en une journée, vous pouvez alors vous permettre de perdre 13 000 $, mais pas plus. Encore une fois, rappelez-vous que votre Perte Quotidienne Maximale prend en compte vos trades ouverts. Par exemple, si en une journée, vous avez des trades clôturés avec une perte de 6 000 $ et que vous ouvrez ensuite un nouveau trade qui passe à une perte flottante de -3 700 $ mais qui finit par être positif, malheureusement, il est déjà trop tard. À un moment donné, votre perte quotidienne était de -9 700 $ sur l'equity, ce qui est plus que la perte autorisée de 8 000 $.<br/>Soyez prudent car la Perte Quotidienne Maximale est réinitialisée à minuit CE(S)T ! Supposons qu'un jour vous ayez un profit de 4 000 $. Le même jour, vous avez une position ouverte avec une perte flottante actuelle de 11 000 $. Ce jour-là, la perte quotidienne maximale n'est pas violée. La perte quotidienne actuelle est de 7 000 $ (4 000 $ de profit clôturé - 11 000 $ de position ouverte). Cependant, si vous maintenez cette position avec une perte ouverte de 11 000 $ après minuit, la limite de perte quotidienne sera violée. En effet, votre profit de la veille ne compte pas pour un nouveau jour et la perte ouverte de 11 000 $ dépasse la perte quotidienne maximale autorisée de 8 000 $.<br/>La taille de la Perte Quotidienne Maximale donne au trader assez d'espace pour trader et elle garantit un risque quotidien clairement défini pour l'investisseur. Le trader et l'investisseur bénéficient tous deux de cette règle car la valeur du compte ne descendra pas en dessous de la limite. C'est aussi pourquoi la limite de Perte Quotidienne Maximale inclut vos pertes flottantes potentielles.",
      message_two:
        "Cette règle peut également être appelée \"stop-loss quotidien du trader\". Selon nos règles, cela est fixé à 5% du solde initial du compte. La règle stipule qu'à tout moment de la journée [CE(S)T = Heure d'Europe centrale (été)], le résultat de toutes les positions clôturées en somme avec les P/L flottants (profits/pertes) actuellement ouverts ne doit pas atteindre la limite de perte quotidienne déterminée. La formule de calcul :<br/>Perte quotidienne actuelle = résultats des positions clôturées ce jour + résultat des positions ouvertes.<br/>Par exemple, dans le cas d'un V Prop Trader Challenge avec un solde initial de compte de 200 000 $, la limite de Perte Quotidienne Maximale est de 10 000 $. Si vous perdez 8 000 $ dans vos trades clôturés, votre compte ne doit pas diminuer de plus de 2 000 $ ce jour-là. Il ne doit pas non plus atteindre -2 000 $ dans vos pertes flottantes ouvertes. La limite inclut les commissions et les swaps.<br/>Inversement, si vous gagnez 5 000 $ en une journée, vous pouvez alors vous permettre de perdre 15 000 $, mais pas plus. Encore une fois, rappelez-vous que votre Perte Quotidienne Maximale prend en compte vos trades ouverts. Par exemple, si en une journée, vous avez des trades clôturés avec une perte de 6 000 $ et que vous ouvrez ensuite un nouveau trade qui passe à une perte flottante de -5 700 $ mais qui finit par être positif, malheureusement, il est déjà trop tard. À un moment donné, votre perte quotidienne était de -11 700 $ sur l'equity, ce qui est plus que la perte autorisée de 10 000 $.<br/>Soyez prudent car la Perte Quotidienne Maximale est réinitialisée à minuit CE(S)T ! Supposons qu'un jour vous ayez un profit de 4 000 $. Le même jour, vous avez une position ouverte avec une perte flottante actuelle de 13 000 $. Ce jour-là, la perte quotidienne maximale n'est pas violée. La perte quotidienne actuelle est de 9 000 $ (4 000 $ de profit clôturé - 13 000 $ de position ouverte). Cependant, si vous maintenez cette position avec une perte ouverte de 13 000 $ après minuit, la limite de perte quotidienne sera violée. En effet, votre profit de la veille ne compte pas pour un nouveau jour et la perte ouverte de 13 000 $ dépasse la perte quotidienne maximale autorisée de 10 000 $.<br/>La taille de la Perte Quotidienne Maximale donne au trader assez d'espace pour trader et elle garantit un risque quotidien clairement défini pour l'investisseur. Le trader et l'investisseur bénéficient tous deux de cette règle car la valeur du compte ne descendra pas en dessous de la limite. C'est aussi pourquoi la limite de Perte Quotidienne Maximale inclut vos pertes flottantes potentielles.",
      message_instant: `Cette règle peut également être appelée "stop-loss quotidien du trader". Selon nos règles, cela est fixé à 3% du solde initial du compte. La règle stipule qu'à tout moment de la journée [CE(S)T = Heure d'Europe centrale (été)], le résultat de toutes les positions clôturées en somme avec les P/L flottants (profits/pertes) actuellement ouverts ne doit pas atteindre la limite de perte quotidienne déterminée. La formule de calcul :
        <br/><br/>
        Perte quotidienne actuelle = résultats des positions clôturées ce jour + résultat des positions ouvertes.
        <br/><br/>
        Par exemple, dans le cas d'un V Prop Trader Challenge avec un solde initial de compte de 200 000 $, la limite de Perte Quotidienne Maximale est de 6 000 $. Si vous perdez 4 000 $ dans vos trades clôturés, votre compte ne doit pas diminuer plus de 2 000 $ ce jour-là. Il ne doit pas non plus atteindre -2 000 $ dans vos pertes flottantes ouvertes. La limite inclut les commissions et les swaps.
        <br/><br/>
        Inversement, si vous gagnez 5 000 $ en une journée, vous pouvez alors vous permettre de perdre 11 000 $, mais pas plus. Encore une fois, rappelez-vous que votre Perte Quotidienne Maximale prend en compte vos trades ouverts. Par exemple, si en une journée, vous avez des trades clôturés avec une perte de 4 000 $ et que vous ouvrez ensuite un nouveau trade qui passe à une perte flottante de -3 700 $ mais qui finit par être positif, malheureusement, il est déjà trop tard. À un moment donné, votre perte quotidienne était de -7 700 $ sur l'equity, ce qui est plus que la perte autorisée de 6 000 $.
        <br/><br/>
        Soyez prudent car la Perte Quotidienne Maximale est réinitialisée à minuit CE(S)T ! Supposons qu'un jour vous ayez un profit de 4 000 $. Le même jour, vous avez une position ouverte avec une perte flottante actuelle de 7 000 $. Ce jour-là, la perte quotidienne maximale n'est pas violée. La perte quotidienne actuelle est de 3 000 $ (4 000 $ de profit clôturé - 7 000 $ de position ouverte). Cependant, si vous maintenez cette position avec une perte ouverte de 7 000 $ après minuit, la limite de perte quotidienne sera violée. En effet, votre profit de la veille ne compte pas pour un nouveau jour et la perte ouverte de 7 000 $ dépasse la perte quotidienne maximale autorisée de 6 000 $.
        <br/><br/>
        La taille de la Perte Quotidienne Maximale donne au trader assez d'espace pour trader et elle garantit un risque quotidien clairement défini pour l'investisseur. Le trader et l'investisseur bénéficient tous deux de cette règle car la valeur du compte ne descendra pas en dessous de la limite. C'est aussi pourquoi la limite de Perte Quotidienne Maximale inclut vos pertes flottantes potentielles.`,
      message_climber: `Cette règle peut également être appelée "stop-loss quotidien du trader". Selon nos règles, cela est fixé à {dailyLossRate}% du solde initial du compte. La règle stipule qu'à tout moment de la journée, le résultat de toutes les positions clôturées en somme avec les P/L flottants (profits/pertes) actuellement ouverts ne doit pas atteindre la limite de perte quotidienne déterminée. La formule de calcul :
        <br/><br/>
        Perte quotidienne actuelle = résultats des positions clôturées ce jour + résultat des positions ouvertes.
        <br/><br/>
        Par exemple, dans le cas d'un V Prop Trader Challenge avec un solde initial de compte de \${balance}, la limite de Perte Quotidienne Maximale est de \${maxDailyLoss}. Si vous perdez \${lossExample1} dans vos trades clôturés, votre compte ne doit pas diminuer de plus de 100 $ ce jour-là. Il ne doit pas non plus atteindre -\${lossExample2} dans vos pertes flottantes ouvertes. La limite inclut les commissions et les swaps.
        <br/><br/>
        Inversement, si vous gagnez \${profitExample1} en une journée, vous pouvez alors vous permettre de perdre \${lossAffordable}, mais pas plus. Encore une fois, rappelez-vous que votre Perte Quotidienne Maximale prend en compte vos trades ouverts. Par exemple, si en une journée, vous avez des trades clôturés avec une perte de \${lossExample3} et que vous ouvrez ensuite un nouveau trade qui passe à une perte flottante de -\${floatingLoss} mais qui finit par être positif, malheureusement, il est déjà trop tard. À un moment donné, votre perte quotidienne était de -\${totalLoss} sur l'equity, ce qui est plus que la perte autorisée de \${maxDailyLoss}.
        <br/><br/>
        Soyez prudent car la Perte Quotidienne Maximale est réinitialisée à minuit ! Supposons qu'un jour vous ayez un profit de \${dayProfit}. Le même jour, vous avez une position ouverte avec une perte flottante actuelle de \${openLoss}. Ce jour-là, la perte quotidienne maximale n'est pas violée. La perte quotidienne actuelle est de \${currentLoss} (\${dayProfit} de profit clôturé - \${openLoss} de position ouverte). Cependant, si vous maintenez cette position avec une perte ouverte de \${midnightLoss} après minuit, la limite de perte quotidienne sera violée. En effet, votre profit de la veille ne compte pas pour un nouveau jour et la perte ouverte de \${midnightLoss} dépasse la perte quotidienne maximale autorisée de \${maxDailyLoss}.
        <br/><br/>
        La taille de la Perte Quotidienne Maximale donne au trader assez d'espace pour trader et elle garantit un risque quotidien clairement défini pour l'investisseur. Le trader et l'investisseur bénéficient tous deux de cette règle car la valeur du compte ne descendra pas en dessous de la limite. C'est aussi pourquoi la limite de Perte Quotidienne Maximale inclut vos pertes flottantes potentielles.`,
      message_dynamic: `Cette règle peut également être appelée "stop-loss quotidien du trader". Selon nos règles, cela est fixé à {maxDailyLossRate}% du solde initial du compte. La règle stipule qu'à tout moment de la journée [CE(S)T = Heure d'Europe centrale (été)], le résultat de toutes les positions clôturées en somme avec les P/L flottants (profits/pertes) actuellement ouverts ne doit pas atteindre la limite de perte quotidienne déterminée. La formule de calcul :
<br/><br/>
Perte quotidienne actuelle = résultats des positions clôturées ce jour + résultat des positions ouvertes.
<br/><br/>
La taille de la Perte Quotidienne Maximale donne au trader assez d'espace pour trader et elle garantit un risque quotidien clairement défini pour l'investisseur. Le trader et l'investisseur bénéficient tous deux de cette règle car la valeur du compte ne descendra pas en dessous de la limite. C'est aussi pourquoi la limite de Perte Quotidienne Maximale inclut vos pertes flottantes potentielles.`
    },
    maxTotalLoss: {
      title: 'Perte Totale Maximale',
      message:
        "Cette règle peut également être appelée « stop-loss du compte ». L'équité du compte de trading ne doit pas, à aucun moment pendant la durée du compte, descendre en dessous de 94 % du solde initial du compte. Pour un Défi V Prop Trader avec un solde de 100 000 $, cela signifie que l'équité minimale possible du compte peut être de 94 000 $. Encore une fois, il s'agit d'une somme de positions clôturées et ouvertes (équité du compte, pas solde). La logique du calcul est la même que pour la Perte Quotidienne Maximale ; la seule différence est qu'elle n'est pas limitée à un jour mais à toute la durée de la période de test. La limite inclut les commissions et les swaps. 6 % du solde initial du compte donne au trader suffisamment d'espace pour prouver que son compte est adapté à l'investissement. C'est un tampon qui devrait maintenir le trader dans le jeu même s'il y a eu des pertes initiales. L'investisseur a l'assurance que le compte du trader ne peut pas descendre en dessous de 94 % de sa valeur en aucune circonstance.",
      message_two:
        "Cette règle peut également être appelée « stop-loss du compte ». L'équité du compte de trading ne doit pas, à aucun moment pendant la durée du compte, descendre en dessous de 90 % du solde initial du compte. Pour un Défi V Prop Trader avec un solde de 100 000 $, cela signifie que l'équité minimale possible du compte peut être de 90 000 $. Encore une fois, il s'agit d'une somme de positions clôturées et ouvertes (équité du compte, pas solde). La logique du calcul est la même que pour la Perte Quotidienne Maximale ; la seule différence est qu'elle n'est pas limitée à un jour mais à toute la durée de la période de test. La limite inclut les commissions et les swaps. 10 % du solde initial du compte donne au trader suffisamment d'espace pour prouver que son compte est adapté à l'investissement. C'est un tampon qui devrait maintenir le trader dans le jeu même s'il y a eu des pertes initiales. L'investisseur a l'assurance que le compte du trader ne peut pas descendre en dessous de 90 % de sa valeur en aucune circonstance.",
      message_instant: `Cette règle peut également être appelée "stop-loss du compte". L'équité du compte de trading ne doit pas, à aucun moment pendant la durée du compte, descendre en dessous de 95% du solde initial du compte. Pour un Défi V Prop Trader avec un solde de 100 000 $, cela signifie que l'équité minimale possible du compte peut être de 95 000 $. Encore une fois, il s'agit d'une somme de positions clôturées et ouvertes (équité du compte, pas solde). La logique du calcul est la même que pour la Perte Quotidienne Maximale ; la seule différence est qu'elle n'est pas limitée à un jour mais à toute la durée de la période de test. La limite inclut les commissions et les swaps. 5% du solde initial du compte donne au trader suffisamment d'espace pour prouver que son compte est adapté à l'investissement. C'est un tampon qui devrait maintenir le trader dans le jeu même s'il y a eu des pertes initiales. L'investisseur a l'assurance que le compte du trader ne peut pas descendre en dessous de 95% de sa valeur en aucune circonstance.`,
      message_climber: `Cette règle peut également être appelée "stop-loss du compte". L'équité du compte de trading ne doit pas, à aucun moment pendant la durée du compte, descendre en dessous de {remainPercent}% du solde initial du compte. Pour un Défi V Prop Trader avec un solde de \${balance}, cela signifie que l'équité minimale possible du compte peut être \${remainAmount}. Encore une fois, il s'agit d'une somme de positions clôturées et ouvertes (équité du compte, pas solde). La logique du calcul est la même que pour la Perte Quotidienne Maximale ; la seule différence est qu'elle n'est pas limitée à un jour mais à toute la durée de la période de test. La limite inclut les commissions et les swaps. {maxLossRate}% du solde initial du compte donne au trader suffisamment d'espace pour prouver que son compte est adapté à l'investissement. C'est un tampon qui devrait maintenir le trader dans le jeu même s'il y a eu des pertes initiales. L'investisseur a l'assurance que le compte du trader ne peut pas descendre en dessous de {remainPercent}% de sa valeur en aucune circonstance.`,
      message_dynamic: `Cette règle peut également être appelée "stop-loss du compte". L'équité du compte de trading ne doit pas, à aucun moment pendant la durée du compte, descendre en dessous de {remainPercent}% du solde initial du compte. Pour un Défi V Prop Trader avec un solde de 100 000 $, cela signifie que l'équité minimale possible du compte peut être de \${remainAmount}. Encore une fois, il s'agit d'une somme de positions clôturées et ouvertes (équité du compte, pas solde). La logique du calcul est la même que pour la Perte Quotidienne Maximale ; la seule différence est qu'elle n'est pas limitée à un jour mais à toute la durée de la période de test. La limite inclut les commissions et les swaps. {maxLossRate}% du solde initial du compte donne au trader suffisamment d'espace pour prouver que son compte est adapté à l'investissement. C'est un tampon qui devrait maintenir le trader dans le jeu même s'il y a eu des pertes initiales. L'investisseur a l'assurance que le compte du trader ne peut pas descendre en dessous de {remainPercent}% de sa valeur en aucune circonstance.`
    },
    minTradingDays: {
      title: 'Jours de Trading Minimaux',
      message:
        "Pour atteindre cet objectif, vous devez trader pendant au moins 5 jours de trading distincts. Cela signifie que vous devez ouvrir au moins une position chaque jour pendant au moins 5 jours différents. Ces jours n'ont pas besoin d'être consécutifs. Cela nous aide à évaluer la cohérence de votre stratégie de trading.",
      message_two:
        "Pour atteindre cet objectif, vous devez trader pendant au moins 5 jours de trading distincts. Cela signifie que vous devez ouvrir au moins une position chaque jour pendant au moins 5 jours différents. Ces jours n'ont pas besoin d'être consécutifs. Cela nous aide à évaluer la cohérence de votre stratégie de trading.",
      message_instant: `Vous devez réaliser au moins 7 jours de profit minimum à la fin de chaque période de 30 jours. La première période de 30 jours commence le jour de votre premier trade. Un jour de profit minimum n'est comptabilisé que si le profit journalier est d'au moins 0,25% du solde du compte. La période de 30 jours se réinitialise soit à la fin de chaque cycle, soit lors du traitement d'une récompense. Le non-respect de cette exigence à la fin de toute période de 30 jours entraînera une violation des règles.`,
      message_climber: `Pour atteindre cet objectif, vous devez trader pendant au moins {tradingDays} jours pendant le cycle de durée actuel. Au moins une position doit être ouverte chacun de ces jours. Un jour de trading est défini comme un jour où au moins une transaction est exécutée. Si une transaction est maintenue sur plusieurs jours, seul le jour où la transaction a été exécutée est considéré comme un jour de trading.`,
      message_dynamic: `Pour atteindre cet objectif, vous devez trader pendant au moins {minTradingDays} jours pendant le cycle de durée actuel. Au moins une position doit être ouverte chacun de ces jours. Un jour de trading est défini comme un jour où au moins une transaction est exécutée. Si une transaction est maintenue sur plusieurs jours, seul le jour où la transaction a été exécutée est considéré comme un jour de trading.`
    },
    tradingPeriod: {
      title: 'Période de Trading',
      message:
        'La durée de la période de trading est illimitée. Vous pouvez prendre tout le temps nécessaire pour atteindre les objectifs requis, tant que vous respectez les règles de perte maximale quotidienne et de perte totale maximale.',
      message_two:
        'La durée de la période de trading est illimitée. Vous pouvez prendre tout le temps nécessaire pour atteindre les objectifs requis, tant que vous respectez les règles de perte maximale quotidienne et de perte totale maximale.',
      message_instant: `La tranquillité d'esprit est absolument cruciale pour pouvoir se concentrer pleinement sur vos performances de trading. Nous ne voulons pas mettre nos traders sous une pression inutile et par conséquent, la Période de Trading est complètement illimitée. Avec V Prop Trader, vous pouvez prendre tout le temps dont vous avez besoin pour atteindre votre Objectif de Profit.`
    },
    consistencyRewards: {
      title: 'Score de Cohérence',
      message_instant: `V Prop Trader a lancé une métrique appelée "Score de Cohérence" pour permettre aux traders de suivre leur cohérence. Cet indicateur mesure la cohérence des trades de chaque trader, une valeur plus élevée indiquant une plus grande cohérence des trades, ce qui pourrait aider nos traders à obtenir de meilleurs résultats, ce qui devrait être l'objectif de toute personne souhaitant rester dans le business du trading sur une plus longue période.
<br/><br/>
La formule de calcul du Score de Cohérence est simple : (1 – (valeur absolue du jour le plus profitable ou perdant / résultat absolu de tous les jours de trading)) x 100%.
<br/><br/>
Exemple :<br/>
Résultats du trader :<br/>
Jour 1 : +100<br/>
Jour 2 : -500<br/>
Jour 3 : +800
<br/><br/>
Le plus grand profit journalier était de 800.
La somme absolue de tous les jours de trading est 100 + 500 + 800 = 1400.
Score de Cohérence = (1-(800/1400))x100 = 43%.）`
    }
  },
  ADD_CHALLENGE: {
    TITLE: 'Ajouter un défi',
    TITLE_PC: 'Configurez vos besoins et commencez le défi Prop Trader',
    CALCULATING_PRICE: 'Calcul du prix...',
    TRADING_ACCOUNT_CURRENCY: 'Devise du compte de trading',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Devise du compte de trading',
      message:
        "La devise du compte ne peut pas être modifiée ultérieurement. Les retraits peuvent ensuite être convertis dans n'importe quelle devise dans laquelle les comptes de Défi Prop Trader sont disponibles."
    },
    COUPON_TEXT: {
      SELECTED_COUPONS: 'Coupons sélectionnés ({count})',
      AVAILABLE_COUPONS: '{count} coupons disponibles',
      CHOOSE: 'Choisir'
    },
    ACCOUNT_BALANCE: 'Solde du compte',
    ACCOUNT_BALANCE_INFO: {
      title: 'Solde du compte',
      message:
        'Sélectionnez votre solde de compte préféré. Des soldes plus élevés offrent de plus grandes opportunités de trading mais nécessitent également des investissements initiaux plus importants.'
    },
    CHALLENGE_TYPE: {
      TITLE: 'Type de défi',
      TWO_PHASE: 'Défi en 2 phases',
      ONE_PHASE: 'Défi en 1 phase',
      INSTANT: 'Instantané',
      ONE_STEP: '1 étape',
      TWO_STEP: '2 étapes',
      CLIMBER: 'Grimpeur'
    },
    ACCOUNT_TYPE: 'Type de compte',
    ACCOUNT_TYPE_INFO: {
      title: 'Type de compte',
      message:
        'Choisissez entre VBS Basic (effet de levier 1:100) et VBS Pro (effet de levier 1:30). Les comptes Pro permettent le trading de nuit et le trading pendant les annonces économiques avec un effet de levier plus conservateur.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: 'Effet de levier 1:100'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: 'Effet de levier 1:30'
      }
    },
    PRO_INFO:
      "Avec un type de compte VBS Pro, vous pouvez conserver des trades pendant la nuit et le week-end. Vous pouvez également trader pendant les annonces économiques. L'effet de levier sur le type de compte Pro est de 1:30.",
    INSTANT_PRO_INFO:
      "Avec un type de compte VBS Pro.L'effet de levier sur le type de compte Pro est de 1:30.",
    TERMS_TITLE: 'CONDITIONS GÉNÉRALES DU PROP TRADER (CGP)',
    CONFIRM_BUTTON: 'Confirmer et procéder au paiement',
    BUY_ONE_GET_ONE_FREE: 'Un acheté, un offert',
    PROMOTION_INFO: `L'essai gratuit VBS {balance} USD est disponible pour \${price}. Cette promotion est disponible uniquement pour les clients qui n'ont pas déjà un essai gratuit VBS {balance2} USD actif`,
    BUTTON: {
      CONFIRM: 'Confirmer et procéder au paiement',
      FREE_CHALLENGE: 'Défi Gratuit'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Prix estimé'
    },
    PAYMENT_METHOD: 'Méthode de paiement',
    COUPON: 'Coupon',
    NO_COUPONS_AVAILABLE: 'Aucun coupon disponible pour le moment',
    PLATFORM: 'Plateforme',
    TERMS_AND_CONDITIONS: 'Conditions générales',
    I_AGREE_WITH_ALL_TERMS: 'Je accepte tous les termes',
    I_HAVE_READ_TERMS: "J'ai lu et accepté",
    TERMS_OF_USE: "Conditions d'utilisation",
    ALL_INFO_CORRECT:
      "Toutes les informations fournies sont correctes et correspondent à l'identité officielle",
    I_HAVE_READ_TERMS_CONDITIONS: "J'ai lu et accepté",
    CONFIRM_NOT_US_CITIZEN: 'Je confirme que je ne suis pas un citoyen ou un résident américain',
    TRADING_RULES: 'Règles de trading',
    I_UNDERSTAND: 'Je comprends',
    BUY_ONE_GET_ONE_TITLE: 'Un acheté, un offert',
    BUY_ONE_GET_ONE_INFO:
      'Les utilisateurs qui ont acheté avec succès un défi de ${amount} auront droit à un défi prop trader ${giftAmount} gratuit.'
  },
  PAY_ORDER: {
    TITLE: 'Payer la commande',
    STATUS: {
      TITLE: 'La commande a été reçue',
      DESCRIPTION:
        'Nous commencerons à traiter votre Défi Prop Trader dès réception du paiement. Vos identifiants de connexion vous seront envoyés par e-mail <b>dans les 24 heures</b> suivant la réception du paiement.'
    },
    LABELS: {
      ORDER_NUMBER: 'Numéro de commande',
      ACCOUNT_SIZE: 'Taille du compte',
      ACCOUNT_TYPE: 'Type de compte',
      COUPON: 'Coupon',
      TRADING_ACCOUNT_CURRENCY: 'Devise du compte de trading',
      PLATFORM: 'Plateforme',
      PAYMENT_METHOD: 'Méthode de paiement',
      TO_BE_PAID: 'À payer'
    },
    VALUES: {
      WALLET: 'Portefeuille',
      CHOOSE: 'Choisir',
      PLATFORM: 'MT5',
      ACCOUNT_TYPE: 'VBS Basic',
      CURRENCY: 'USD'
    },
    BUTTON: {
      PAY: 'Payer la commande'
    },
    SHEETS: {
      WALLET: {
        TITLE: 'Portefeuille',
        OPTIONS: [
          { label: 'Portefeuille', value: 'Wallet' },
          { label: 'USDT', value: 'USDT' }
        ]
      },
      COUPON: {
        TITLE: 'Sélectionner un coupon disponible',
        EMPTY_TEXT: 'Aucun coupon disponible pour le moment'
      }
    }
  },
  ACCOUNT_LIST: {
    TITLE: 'Compte acheté',
    LABELS: {
      LOGIN: 'Identifiant :',
      BALANCE: 'Solde :',
      RESULT: 'Résultat :',
      METHOD: 'Plan de compte :',
      ACCOUNT_PLAN: '',
      CHALLENGE_TYPE: 'Type de défi :',
      STAGE: 'Étape :'
    },
    METHOD_TYPES: {
      NORMAL: 'Compte standard',
      FREE: "Compte d'essai retirable",
      PAY_LATER: 'Compte Grimpeur'
    },
    STEPS: {
      STEP_1: 'Étape 1',
      STEP_2: 'Étape 2',
      STEP_3: 'Étape 3'
    },
    STATUS: {
      SUCCESS: 'Réussite',
      FAILED: 'Échec',
      ONGOING: 'En cours',
      NOT_STARTED: 'Non commencé'
    },
    BUTTONS: {
      CREDENTIALS: 'Identifiants',
      LOGIN_INFO: 'Login Info',
      DETAIL: 'Détail',
      CERTIFICATE: 'Certificat',
      TRADING: 'Trading'
    },
    FILTER: {
      ALL: 'TOUS',
      FAILED: 'Échoué',
      ONGOING: 'En cours',
      UNCHALLENGED: 'Non défié'
    },
    CREDENTIALS_DIALOG: {
      TITLE: 'Informations de connexion',
      SECTIONS: {
        PLATFORM: 'Plateforme',
        ACCOUNT_INFORMATION: 'Informations du compte'
      },
      LABELS: {
        LOGIN: 'Identifiant :',
        MASTER_PASSWORD: 'Mot de passe principal',
        READ_ONLY_PASSWORD: 'Mot de passe en lecture seule',
        SERVER: 'Serveur :',
        HOST: 'Hôte :'
      },
      BUTTONS: {
        CHANGE: 'MODIFIER',
        ANDROID: 'Android',
        IOS: 'IOS',
        WEB_TRADING: 'Trading Web',
        WINDOWS: 'Windows',
        MAC_OS: 'Mac OS',
        IPHONE_IPAD: 'iPhone/iPad',
        ANDROID_TABLET: 'Android/Tablette',
        START_TRADING_NOW: 'Commencer à trader maintenant (Navegador)',
        BUY_NOW: 'Acheter maintenant'
      },
      BADGES: {
        NEED: 'Nécessaire ?'
      },
      MT5_PLATFORM: {
        FREE_ACCOUNT_RESTRICTION_MESSAGE:
          "Les comptes défi gratuits ne peuvent pas être utilisés avec la plateforme MT5. Si vous souhaitez utiliser MT5, nous vous recommandons d'acheter les produits de défi suivants :",
        NON_FREE_ACCOUNT_RESTRICTION_MESSAGE:
          "Si vous souhaitez utiliser MT5, nous vous recommandons d'acheter les produits de défi suivants :"
      },
      PRODUCTS: {
        INSTANT_ACCOUNT: {
          TITLE: 'Compte instantané',
          BALANCE: 'Solde : 500USD',
          TYPE: 'Type : V Pro',
          PRICE_TAG: 'Seulement 9,99 $'
        },
        TWO_STEP_ACCOUNT: {
          TITLE: 'Compte en 2 étapes',
          BALANCE: 'Solde : 2000USD',
          TYPE: 'Type : V Pro',
          PRICE_TAG: 'Seulement 9,99 $'
        },
        CLIMBER_ACCOUNT: {
          TITLE: 'Compte Grimpeur',
          BALANCE: 'Solde : 2000USD',
          TYPE: 'Type : V Pro',
          PRICE_TAG: 'Étape 1 2,99 $'
        }
      },
      TOOLTIPS: {
        MASTER_PASSWORD:
          "Utilisez ce mot de passe pour vous connecter à votre compte afin d'exécuter et gérer vos transactions.",
        READ_ONLY_PASSWORD:
          "Utilisez ce mot de passe pour vous connecter à votre compte et consulter uniquement vos résultats. Le mot de passe Investisseur est en lecture seule et ne permet pas l'exécution ou la gestion des transactions."
      },
      SERVER_NAME: 'V Prop Trader-Server',
      PLATFORM: 'MT5',
      FORTEX_LOGIN_GUIDE: 'Comment se connecter à Fortex ?',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: 'Changer le mot de passe',
        NEW_PASSWORD: 'Nouveau mot de passe',
        CONFIRM_PASSWORD: 'Confirmer le mot de passe',
        PLACEHOLDERS: {
          PASSWORD: 'Veuillez saisir'
        },
        PASSWORD_RULES:
          'Le mot de passe doit comporter au moins 8 caractères et contenir une combinaison de lettres majuscules et minuscules, de chiffres et de caractères spéciaux.',
        CANCEL: 'Annuler',
        CONFIRM: 'OK',
        SUCCESS: 'Mot de passe modifié avec succès',
        ERROR: 'Échec de modification du mot de passe',
        EMPTY_PASSWORD: 'Veuillez saisir un mot de passe',
        PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
        INVALID_PASSWORD: 'Le mot de passe ne répond pas aux exigences'
      }
    },
    ACTIONS: {
      CREDENTIALS: 'Voir les identifiants',
      DETAIL: 'Voir le détail'
    },
    TABS: {
      ALL: 'Tous',
      STEP_1: 'Étape 1',
      STEP_2: 'Étape 2',
      FINAL: 'Final'
    },
    PROGRESS: {
      STEP_1: 'Étape 1',
      STEP_2: 'Étape 2',
      FINAL: 'Final'
    },
    GOALS: {
      PROFIT: 'Objectif de profit',
      MAX_DAILY_LOSS: 'Perte quotidienne max',
      MAX_LOSS: 'Perte totale max',
      MIN_TRADING_DAYS: 'Jours de trading min'
    },
    APPEND_TEXT: {
      CHALLENGE: 'Défi',
      EVALUATION: 'Évaluation',
      PROP_TRADER: 'Prop Trader'
    }
  },
  // ACCOUNT_INTRO: {
  //   TITLE: 'Introduction au compte',
  //   CHALLENGE: {
  //     TITLE: 'Défi Prop Trader',
  //     DESCRIPTION:
  //       "Montrez-nous vos compétences de trading. Réussissez le cours d'évaluation et recevez le compte Prop Trader !",
  //     AMOUNT: "Tradez jusqu'à 200 000 $ sur un compte Prop Trader",
  //     FEATURES: {
  //       FEATURE1: "Nous vous fournissons un compte Prop Trader jusqu'à 200 000 $",
  //       FEATURE2: 'Prouvez vos compétences de trading',
  //       FEATURE3: 'Analyse complète du compte',
  //       FEATURE4: 'Applications premium'
  //     },
  //     BUTTON: 'COMMENCER LE DÉFI PROP TRADER'
  //   },
  //   FREE_TRIAL: {
  //     TITLE: 'Essai gratuit',
  //     DESCRIPTION: 'Maîtrisez vos compétences',
  //     AMOUNT: 'Pratiquez votre trading sans risquer quoi que ce soit',
  //     FEATURES: {
  //       FEATURE1: "Pas d'éligibilité pour un compte Prop Trader",
  //       FEATURE2: '14 jours',
  //       FEATURE3: 'Analyse de compte basique',
  //       FEATURE4: 'Applications limitées'
  //     },
  //     BUTTON: 'ESSAYER GRATUITEMENT',
  //     TIPS: 'Profitez de cette opportunité pour vous familiariser avec nos objectifs de trading sans risquer quoi que ce soit. Soyez discipliné et gérez votre risque avec soin. Notre essai gratuit de 14 jours est une version raccourcie du défi Prop Trader pour vous permettre de vous entraîner au trading avec nous. Surveillez vos performances dans le compte.'
  //   }
  // },
  ACCOUNT_INTRO: {
    FREE_CHALLENGE: {
      RIBBON: 'Gratuit !',
      TITLE: 'Défi Gratuit',
      DESCRIPTION: 'Gagnez des profits en terminant sous 30 jours !',
      BUTTON: 'Commencer le Défi Gratuit',
      FEATURES: {
        FEATURE1: 'Obtenez votre compte défi gratuit de 1 000 $',
        FEATURE2: 'Complétez toutes les étapes du défi',
        FEATURE3: 'Demandez un paiement'
      }
    },
    PROP_TRADER_CHALLENGE: {
      RIBBON: 'Tradez jusqu’à 200 000 $ sur un compte Prop Trader !',
      TITLE: 'Défi Prop Trader',
      DESCRIPTION:
        'Montrez-nous vos compétences de trading. Réussissez le cours d’évaluation et recevez le compte Prop Trader !',
      BUTTON: 'Commencer le Défi Prop Trader',
      FEATURES: {
        FEATURE1: 'Nous vous fournissons un compte Prop Trader jusqu’à 200 000 $',
        FEATURE2: 'Prouvez vos compétences de trading',
        FEATURE3: 'Analyse complète du compte',
        FEATURE4: 'Applications premium'
      }
    }
  },
  // 公共文本
  COMMON: {
    COPY: 'Copier',
    COPY_SUCCESS: 'Copié avec succès',
    COPY_FAILED: 'Échec de la copie',
    NO_CONTENT: 'Aucun contenu à copier',
    NO_DATA: 'Aucune donnée',
    VERIFY: 'Vérifier',
    VERIFIED: 'Vérifié',
    WALLET_BALANCE: 'Solde du portefeuille',
    SAVE_THIS_PICTURE: 'Enregistrer cette image',
    SAVE_SUCCESS: 'Enregistré avec succès',
    SAVE_FAILED: "Échec de l'enregistrement",
    PASSWORD_UPDATED: 'Mot de passe modifié avec succès',
    STATUS: 'Statut',
    PLACEHOLDER: 'Veuillez entrer'
  },
  ERRORS: {
    FETCH_PASSWORDS_ERROR: 'Échec de la récupération des mots de passe : {message}',
    FETCH_DOWNLOAD_LINKS: 'Échec de la récupération des liens de téléchargement',
    OPEN_DOWNLOAD_LINK: "Échec de l'ouverture du lien de téléchargement",
    DOWNLOAD_LINK_NOT_AVAILABLE: 'Lien de téléchargement non disponible',
    DOWNLOAD: {
      FETCH_FAILED: "Échec de l'obtention du lien de téléchargement",
      LINK_NOT_AVAILABLE: 'Lien de téléchargement non disponible',
      HANDLE_FAILED: 'Échec du traitement du téléchargement'
    },
    // 认证相关错误
    AUTH: {
      FAILED: "Échec d'authentification, veuillez vous reconnecter",
      EXPIRED: 'Authentification expirée, veuillez vous reconnecter',
      UNAUTHORIZED: 'Accès non autorisé, veuillez vous connecter avec les identifiants appropriés'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: 'Échec de connexion, veuillez réessayer',
      INVALID_CREDENTIALS: 'WhatsApp/email/téléphone ou mot de passe invalide',
      COMMON: "Une erreur s'est produite lors de la connexion"
    },
    // 注册相关错误
    REGISTER: {
      FAILED: "Échec de l'inscription",
      COMMON: "Une erreur s'est produite lors de l'inscription"
    },
    // 验证码相关错误
    VERIFICATION: {
      SEND_FAILED: "Échec de l'envoi du code de vérification",
      VERIFY_FAILED: 'Échec de la vérification du code'
    },
    // 密码相关错误
    PASSWORD: {
      RESET_FAILED: 'Échec de la réinitialisation du mot de passe',
      CHANGE_FAILED: 'Échec de la modification du mot de passe'
    },
    // 账户相关错误
    ACCOUNT: {
      CREATE_FAILED: 'Échec de la création du compte',
      FETCH_FAILED: 'Échec de la récupération des informations du compte'
    },
    // 支付相关错误
    PAYMENT: {
      FAILED: 'Échec du paiement',
      PROCESS_FAILED: 'Échec du traitement du paiement'
    },
    // 国家/地区相关错误
    COUNTRY: {
      FETCH_FAILED: 'Échec de la récupération de la liste des pays'
    },
    // 复制相关错误
    COPY: {
      FAILED: 'Échec de la copie',
      LINK_FAILED: 'Échec de la copie du lien'
    },
    // 通用错误
    COMMON: {
      NETWORK_ERROR: 'Erreur réseau survenue',
      SERVER_ERROR: 'Erreur serveur survenue',
      UNKNOWN_ERROR: 'Une erreur inconnue est survenue'
    },
    USER: {
      GET_INFO_FAILED: "Échec de l'obtention des informations utilisateur",
      UPDATE_INFO_FAILED: 'Échec de la mise à jour des informations utilisateur',
      LOGOUT_FAILED: 'Échec de la déconnexion'
    },
    PERSONAL_INFO: {
      GET_INFO_FAILED: "Échec de l'obtention des informations personnelles",
      UPDATE_INFO_FAILED: 'Échec de la mise à jour des informations personnelles'
    },
    BALANCE: {
      GET_BALANCE_FAILED: "Échec de l'obtention des informations de solde"
    },
    NEXT_LEVEL: {
      FAILED: "Échec de l'accès au niveau suivant",
      NO_LOGIN_ID: "Échec de l'obtention des informations de compte pour la phase suivante"
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: 'Détail du compte',
    TRADER_CHALLENGE: {
      TITLE: 'Défi',
      LABELS: {
        CHALLENGE_TYPE: 'Type de défi',
        STATUS: 'Statut',
        START: 'Début',
        ACCOUNT_SIZE: 'Taille du compte',
        ACCOUNT_TYPE: 'Type de compte',
        CURRENT_PHASE: 'Phase actuelle',
        PLATFORM: 'Plateforme',
        LAST_UPDATED: 'Dernière mise à jour'
      },
      VALUES: {
        CHALLENGE_TYPE: {
          TWO_PHASE: 'Défi en 2 phases',
          ONE_PHASE: 'Défi en 1 phase'
        },
        DOWNLOAD: 'Télécharger',
        CANCELED: 'Annulé',
        VBS_BASIC: 'V Basic',
        CHALLENGE_PHASE: 'Phase de défi'
      }
    },
    CURRENT_RESULTS: {
      TITLE: 'Résultats actuels',
      LABELS: {
        TODAY_PERMITTED_LOSS: "Perte autorisée aujourd'hui",
        MAX_PERMITTED_LOSS: 'Perte maximale autorisée',
        TODAY_PROFIT: "Profit aujourd'hui"
      },
      INFO_MESSAGES: {
        TODAY_PERMITTED_LOSS:
          "Cette valeur indique le montant de la marge de perte autorisée dont vous disposez un jour donné, par rapport à l'équité actuelle de votre compte.",
        MAX_PERMITTED_LOSS:
          "Cette valeur indique le montant total de la marge de perte autorisée dont vous disposez, par rapport à l'équité actuelle de votre compte.",
        TODAY_PROFIT:
          'Cette valeur montre vos P/L fermés et flottants tels que mesurés depuis minuit CE(S)T.'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: 'Résultats actuels',
      INFO_MESSAGE: 'Informations sur le graphique des résultats de trading',
      NO_DATA_MESSAGE:
        'Le graphique et les autres valeurs MetriX seront mis à jour avec la première transaction fermée'
    },
    CONSISTENCY_SCORE: {
      TITLE: 'Score de constance',
      INFO_MESSAGE: 'Informations sur le score de constance de trading',
      SEGMENTS: {
        LOW: '0-30%',
        MEDIUM: '30%-80%',
        HIGH: '80%-100%'
      }
    },
    OBJECTIVES: {
      TITLE: 'Objectifs',
      INFO_MESSAGE: 'Informations sur les objectifs de trading',
      TABLE_HEADERS: {
        TRADING: 'Objectifs\nde trading',
        RESULTS: 'Résultats',
        SUMMARY: 'Résumé'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: 'Minimum {days}\njours de trading',
          PASS: 'RÉUSSI',
          NOT_PASS: 'NON RÉUSSI'
        },
        MAX_DAILY_LOSS: {
          LABEL: 'Perte quotidienne\nmax ${amount}',
          PASS: 'RÉUSSI',
          NOT_PASS: 'NON RÉUSSI'
        },
        MAX_LOSS: {
          LABEL: 'Perte max\n${amount}',
          PASS: 'RÉUSSI',
          NOT_PASS: 'NON RÉUSSI'
        },
        PROFIT_TARGET: {
          LABEL: 'Objectif de profit\n${amount}',
          PASS: 'RÉUSSI',
          NOT_PASS: 'NON RÉUSSI'
        },
        FLOATING_PNL: {
          LABEL: 'P/L flottant\n${amount}',
          PASS: 'RÉUSSI',
          NOT_PASS: 'NON RÉUSSI'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: "Commencer l'étape d'évaluation",
        START_PROP_TRADER_ACCOUNT: 'Commencer le compte financé',
        REFRESH: 'Actualiser'
      },
      REFRESH_MESSAGES: {
        LOGIN_REQUIRED: 'Vous devez vous connecter pour actualiser',
        REFRESH_SUCCESS: 'Données actualisées avec succès',
        REFRESH_FAILED: "Échec de l'actualisation des données"
      }
    },
    FEATURES: {
      TITLE: 'Fonctionnalités',
      TABLE_HEADERS: {
        FEATURE: 'Fonctionnalité',
        ALLOWED: 'Autorisé',
        RESULT: 'Résultat'
      },
      NEWS_TRADING: 'Trading pendant les actualités',
      WEEKEND_HOLDING: 'Détention en weekend',
      OVERNIGHT_HOLDING: 'Détention overnight'
    },
    PAYOUT_CONDITIONS: {
      TITLE: 'Conditions de paiement',
      TABLE_HEADERS: {
        CONDITION: 'Condition de paiement',
        RESULTS: 'Résultats',
        SUMMARY: 'Résumé'
      },
      PASS: 'RÉUSSI',
      NOT_PASS: 'NON RÉUSSI',
      CONSISTENCY_SCORE: 'Score de cohérence {percent}%',
      SAFETY_CUSHION: 'Marge de sécurité {percent}%',
      MAX_LOSS_OVER_MAX_PROFIT: 'La perte maximale ne peut pas dépasser le profit maximal',
      YES: 'Oui',
      NO: 'Non',
      INFO_MESSAGES: {
        CONSISTENCY_SCORE:
          "Vous devez atteindre un score de cohérence de {percent}% sur votre compte instantané pour demander une récompense. Si vous n'atteignez pas le score de cohérence de {percent}%, vous pouvez continuer à trader jusqu'à ce que vous atteigniez le score de cohérence. Cela signifie que le jour de profit maximum ne peut pas dépasser {percent}% du profit.",
        SAFETY_CUSHION:
          'Les premiers {percent}% de profit générés sur le compte instantané ne peuvent pas être demandés comme récompense, mais servent de marge de sécurité pour protéger votre compte contre le déclenchement de la limite de perte quotidienne de {percent}% lors de la demande de récompense.',
        MAX_LOSS_OVER_MAX_PROFIT:
          "La perte maximale sur le compte ne peut pas dépasser le profit maximal. Si cette condition n'est pas remplie, vous devez continuer à trader jusqu'à ce que la perte maximale ne dépasse plus le profit maximal."
      }
    },
    STATISTICS: {
      TITLE: 'Statistiques',
      INFO_MESSAGE: 'Informations sur les statistiques de trading',
      LABELS: {
        EQUITY: 'Équité',
        BALANCE: 'Solde',
        TRADES: 'Nb. de trades',
        LOTS: 'Lots',
        WIN_RATE: 'Taux de réussite',
        AVG_PROFIT: 'Profit moyen',
        AVG_LOSS: 'Perte moyenne',
        AVG_RRR: 'RRR moyen',
        EXPECTANCY: 'Espérance',
        PROFIT_FACTOR: 'Facteur de profit',
        SHARPE_RATIO: 'Ratio de Sharpe'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          "RRR (Ratio Risque-Rendement) est le rapport entre le profit moyen et la perte moyenne de vos positions de compte. Le RRR seul ne signifie pas nécessairement un système de trading rentable s'il n'est pas considéré conjointement avec le taux de réussite.",
        EXPECTANCY:
          "L'espérance projette la valeur hypothétique de tout futur trade unique, basée sur le rapport entre votre ratio de gain, ratio de perte et RRR du compte.",
        PROFIT_FACTOR:
          "Le facteur de profit est le rapport entre les profits bruts divisés par les pertes brutes. Si le facteur de profit est supérieur à 1, le système de trading indique une rentabilité. Plus le facteur de profit est élevé, mieux c'est.",
        SHARPE_RATIO: 'Rendements ajustés au risque basés sur les résultats quotidiens.'
      }
    },
    TRADING_JOURNAL: {
      TITLE: 'Journal de trading',
      INFO_MESSAGE:
        'Les trades sont dans le fuseau horaire de la plateforme qui peut différer du CE(S)T',
      SEARCH: {
        PLACEHOLDER: 'Rechercher'
      },
      SORT: {
        PLACEHOLDER: "Trier par heure d'ouverture",
        TITLE: 'Trier',
        OPTIONS: {
          OPEN_TIME: "Trier par heure d'ouverture",
          CLOSE_TIME: 'Trier par heure de fermeture',
          PROFIT: 'Trier par profit'
        }
      },
      LABELS: {
        TICKET: 'Ticket',
        OPEN: 'Ouvert',
        CLOSE: 'Fermé'
      },
      TABLE_HEADERS: {
        VOLUME: 'Volume',
        SYMBOL: 'Symbole',
        OPEN_PRICE: "Prix d'ouverture",
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: 'Prix de fermeture',
        PROFIT: 'Profit',
        DURATION: 'Durée',
        SERIAL_NUMBER: 'N°',
        TYPE: 'Type',
        TICKET: 'Ticket',
        OPEN: 'Ouvert',
        CLOSE: 'Fermé',
        VOLUME: 'Volume',
        SYMBOL: 'Symbole',
        OPEN_PRICE: "Prix d'ouverture"
      }
    },
    DAILY_SUMMARY: {
      TITLE: 'Résumé quotidien',
      INFO_MESSAGE: 'Le résumé des résultats quotidiens est calculé en heure CE(S)T',
      TABLE_HEADERS: {
        DATE: 'Date',
        TRADES: 'Trades',
        LOTS: 'Lots',
        RESULTS: 'Résultats'
      }
    }
  },
  LOAD_MORE: {
    LOADING: 'Chargement...',
    NO_MORE: 'Plus de données',
    SWIPE_MORE: 'Balayez vers le bas pour voir plus'
  },
  FREE_TRIAL: {
    TITLE: 'Essai gratuit',
    TRADING_ACCOUNT_CURRENCY: 'Devise du compte de trading',
    TIPS: 'Profitez de cette opportunité pour vous familiariser avec nos objectifs de trading sans risquer quoi que ce soit. Soyez discipliné et gérez votre risque avec soin. Notre essai gratuit de 14 jours est une version raccourcie du Défi Prop Trader pour vous permettre de vous entraîner au trading avec nous. Surveillez vos performances dans le compte.',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Devise du compte de trading',
      message:
        "La devise du compte ne peut pas être modifiée ultérieurement. Les retraits peuvent ensuite être convertis dans n'importe quelle devise dans laquelle les comptes d'essai gratuit sont disponibles."
    },
    ACCOUNT_BALANCE: 'Solde du compte',
    ACCOUNT_BALANCE_INFO: {
      title: 'Solde du compte',
      message: "Sélectionnez votre solde de compte préféré pour votre compte d'essai gratuit."
    },
    ACCOUNT_TYPE: 'Type de compte',
    ACCOUNT_TYPE_INFO: {
      title: 'Type de compte',
      message:
        'Choisissez entre VBS Basic (effet de levier 1:100) et VBS Pro (effet de levier 1:30). Les comptes Pro permettent le trading de nuit et le trading pendant les annonces économiques avec un effet de levier plus conservateur.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: 'Effet de levier 1:100'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: 'Effet de levier 1:30'
      }
    },
    PRO_INFO:
      "Avec un type de compte VBS Pro, vous pouvez maintenir des positions overnight et le week-end. Vous pouvez également trader pendant les annonces économiques. L'effet de levier sur le compte Pro est de 1:30.",
    INSTANT_PRO_INFO:
      "Avec un type de compte VBS Pro.L'effet de levier sur le type de compte Pro est de 1:30.",
    BUTTON: {
      CONFIRM: "Commencer l'essai gratuit"
    },
    ESTIMATED_PRICE: {
      LABEL: 'Prix estimé'
    },
    BUY_ONE_GET_ONE_FREE: 'Essai gratuit',
    PROMOTION_INFO: `L'essai gratuit VBS {balance} USD est disponible pour \${price}. Cette promotion est disponible uniquement pour les clients qui n'ont pas déjà un essai gratuit VBS {balance2} USD actif`
  },
  ME: {
    WALLET_CARD: {
      TITLE: 'Solde du portefeuille',
      BUTTONS: {
        WITHDRAW: 'Retirer des fonds',
        DEPOSIT: 'Déposer des fonds'
      }
    },
    QUICK_ACTIONS: {
      COUPONS: {
        TITLE: 'Mes coupons'
      },
      BILLING: {
        TITLE: 'Ma facturation'
      }
    },
    PAYOUT_SECTION: {
      TITLE: 'Paiement',
      SUBTITLE: 'Prêt à demander votre paiement ?',
      DESCRIPTION:
        'Veuillez cliquer sur le bouton de demande de paiement puis procéder au remplissage des informations requises, notre équipe vous contactera pour les démarches suivantes.',
      BUTTON: 'Demander un paiement'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: 'Identifiant :',
        TYPE: 'Type',
        AMOUNT: 'Montant',
        STATE: 'État',
        CREATE_TIME: 'Date de création :',
        BUTTONS: 'Certificat',
        CERTIFICATE: {
          REWARD: 'RÉCOMPENSE',
          PRESENTED_TO: 'Fièrement présenté à',
          YOUR_REWARD: 'Votre récompense',
          DATE: 'Date'
        }
      },
      NO_DATA: 'Aucune donnée'
    },
    BUTTONS: {
      CHECK: 'Vérifier',
      EDIT: 'Modifier',
      LOGOUT: 'Déconnexion',
      DETAILS: 'Détails',
      MY_INFORMATION: 'Mes informations'
    },
    LOGOUT_DIALOG: {
      TITLE: 'Déconnexion',
      MESSAGE: 'Êtes-vous sûr de vouloir vous déconnecter ?',
      CANCEL: 'Annuler',
      CONFIRM: 'Confirmer'
    },
    PERSONAL_CENTER: {
      TITLE: 'Centre personnel',
      INFORMATION: 'Informations',
      SECURITY: 'Gestion de la sécurité',
      BANK: 'Banque',
      CONTACT: 'Contactez-nous',
      CONTACT_DESCRIPTION:
        "L'équipe mondiale multilingue de V Prop Trader est à votre disposition pour vous aider et vous servir pour une expérience de trading inégalée",
      IB_PROGRAM: 'Programme IB',
      SUPPORT_EMAIL: 'support@vproptrader.com',
      IB_PROGRAME: {
        TITLE: 'Programme IB',
        COMMISSION_TITLE: 'Partenaire Prop Trader',
        COMMISSION_SUBTITLE: 'Structure de commission',
        COMMISSION_CONTENT:
          "Gagnez jusqu'à 20% de commission pour chacun de vos efforts de parrainage !",
        JOIN_TITLE: "Rejoignez notre Programme d'Affiliation",
        JOIN_SUBTITLE: 'Réalisez votre potentiel au maximum !',
        JOIN_DESCRIPTION: `Aidez les traders manquant de capital ou confrontés à des barrières psychologiques à libérer leur potentiel de trading grâce à notre Programme d'Affiliation ! Faites connaître notre projet pour les aider à se développer, et soyez justement récompensé pour cela. Notre programme d'Affiliation contient différents niveaux et avantages que vous pouvez atteindre progressivement. Remplissez simplement le formulaire d'inscription pour commencer, et nous vous contacterons pour discuter des prochaines étapes.`,
        NOVEMBER_TITLE: `AffiliationV Prop TraderNovembre 2024 – nous augmentons les enjeux !`,
        NOVEMBER_DESCRIPTION: `Pour commencer, nous augmentons vos commissions de 25% sur tous les niveaux pour novembre uniquement.\nNe manquez pas cette opportunité limitée dans le temps pour maximiser vos gains !`,
        COMMISSION_LEVELS: {
          BRONZE: 'Bronze : 8% → Bronze + : 10%',
          SILVER: 'Argent : 10% → Argent + : 12,5%',
          GOLD: 'Or : 15% → Or + : 18,75%',
          PLATINUM: 'Platine : 20% → Platine + : 25%'
        },
        COMPETITION_TITLE: 'Compétition de performance',
        COMPETITION_SUBTITLE: 'Récompenses pour les 3 meilleurs affiliés de chaque niveau :',
        COMPETITION_REWARDS: {
          FIRST: '1ère place : 1 080 points FTMO',
          SECOND: '2ème place : 540 points FTMO',
          THIRD: '3ème place : 345 points FTMO'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONZE+',
            COMMISSION: '8%',
            MONTHLY: 'Commission mensuelle requise',
            AMOUNT: '€0',
            CHALLENGE: 'Défi FTMO gratuit',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'ARGENT+',
            COMMISSION: '10%',
            MONTHLY: 'Commission mensuelle requise',
            AMOUNT: '€1 000',
            CHALLENGE: 'Défi FTMO gratuit',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'OR+',
            COMMISSION: '15%',
            MONTHLY: 'Commission mensuelle requise',
            AMOUNT: '€2 000',
            CHALLENGE: 'Défi FTMO gratuit',
            CHALLENGE_VALUE: '$50 000'
          },
          PLATINUM: {
            TITLE: 'PLATINE+',
            COMMISSION: '20%',
            MONTHLY: 'Commission mensuelle requise',
            AMOUNT: '€5 000',
            CHALLENGE: 'Défi FTMO gratuit',
            CHALLENGE_VALUE: '$100 000'
          }
        },
        COMMISSIONS_LABEL: 'Commissions',
        REWARD_TITLE: 'Récompense pour chaque nouveau trader que vous recommandez',
        REWARD_DESCRIPTION:
          "Nous vous récompenserons pour chaque nouveau trader organique qui nous rejoint via votre lien unique.\n\nChaque nouveau client organique qui nous rejoint grâce à vos liens de parrainage vous rapportera une commission très généreuse allant de 8% jusqu'à 20% du prix de son premier DéfiV Prop Traderpayé.",
        LEVELS_TITLE: 'Différents niveaux de partenariat',
        LEVELS_DESCRIPTION:
          "Notre programme d'Affiliation comprend désormais 4 niveaux qui peuvent être atteints mensuellement en parrainant de nouveaux traders. Chaque niveau de récompense a ses conditions spécifiques. Plus vous parrainez de clients sur une base mensuelle, plus le niveau que vous pouvez atteindre est élevé. Chaque niveau apporte ensuite un pourcentage de commission différent allant de 8% jusqu'à 20%.",
        GET_STARTED_TITLE: 'Prêt à commencer ?',
        GET_STARTED_DESCRIPTION:
          "Une fois que vous êtes prêt, remplissez le formulaire d'inscription pour notre Programme d'Affiliation. Remplissez le formulaire et envoyez-le nous. Nous vous contacterons rapidement pour discuter des étapes spécifiques et des opportunités qui vous attendent en tant que partenaire précieux.",
        REGISTER_BUTTON: "S'INSCRIRE",
        REGISTER_DIALOG: {
          TITLE: 'Inscription',
          FIRST_NAME: {
            LABEL: 'Prénom',
            PLACEHOLDER: 'Prénom'
          },
          LAST_NAME: {
            LABEL: 'Nom',
            PLACEHOLDER: 'Nom'
          },
          BUTTONS: {
            CONFIRM: 'OK',
            CANCEL: 'Annuler'
          },
          MESSAGES: {
            REQUIRED_FIELDS: 'Veuillez remplir tous les champs obligatoires',
            SUBMIT_SUCCESS: 'Inscription soumise avec succès',
            SUBMIT_FAILED: "Échec de l'inscription"
          }
        }
      },
      MY_TICKETS: {
        TITLE: 'Mes tickets',
        REQUEST_NUMBER: 'Numéro de demande',
        DESCRIPTION: 'Description',
        REPLY_CONTENT: 'Contenu de la réponse',
        CREATE_TIME: 'Date de création',
        ADD: 'Ajouter',
        ADD_TICKET: 'Ajouter un ticket',
        ADD_TICKET_DESCRIPTION: 'Veuillez saisir votre description',
        ADD_TICKET_CONFIRM: 'OK',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: 'Veuillez saisir une description'
          },
          SUCCESS: {
            CREATED: 'Ticket créé avec succès'
          }
        }
      }
    },
    SECURITY_MANAGEMENT: {
      TITLE: 'Gestion de la sécurité',
      OLD_PASSWORD: 'Ancien mot de passe',
      NEW_PASSWORD: 'Nouveau mot de passe',
      CONFIRM_PASSWORD: 'Confirmer le mot de passe',
      SAVE: 'Enregistrer',
      MESSAGES: {
        SUCCESS: {
          PASSWORD_CHANGED: 'Mot de passe modifié avec succès'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: 'Veuillez saisir un mot de passe'
          },
          INVALID: {
            PASSWORD: 'Le mot de passe doit comporter au moins 8 caractères'
          },
          PASSWORD_MISMATCH: 'Les mots de passe ne correspondent pas',
          CHANGE_FAILED: 'Échec de la modification du mot de passe'
        }
      }
    },
    INFORMATION: {
      TITLE: 'Informations',
      BASIC_INFORMATION: 'Informations de base',
      ID_INFORMATION: "Informations d'identité",
      FIRST_NAME: 'Prénom',
      LAST_NAME: 'Nom',
      GENDER: 'Genre',
      BIRTH_DAY: 'Date de naissance',
      NATIONALITY: 'Nationalité',
      AREA_CODE: 'Indicatif régional',
      PHONE_NUMBER: 'Numéro de téléphone',
      CARD_TYPE: 'Type de carte',
      ID_NUMBER: "Numéro d'identité",
      FRONT_IMAGE: 'Image recto',
      REVERSE_IMAGE: 'Image verso',
      SAVE: 'Enregistrer',
      MESSAGES: {
        SUCCESS: {
          INFO_SAVED: 'Informations enregistrées avec succès'
        },
        ERROR: {
          REQUIRED: {
            FIRST_NAME: 'Veuillez saisir votre prénom',
            LAST_NAME: 'Veuillez saisir votre nom',
            GENDER: 'Veuillez sélectionner votre genre',
            BIRTH_DAY: 'Veuillez sélectionner votre date de naissance',
            NATIONALITY: 'Veuillez sélectionner votre nationalité',
            AREA_CODE: "Veuillez sélectionner l'indicatif régional",
            PHONE_NUMBER: 'Veuillez saisir votre numéro de téléphone',
            CARD_TYPE: 'Veuillez sélectionner le type de carte',
            ID_NUMBER: "Veuillez saisir votre numéro d'identité",
            FRONT_IMAGE: "Veuillez télécharger l'image recto",
            REVERSE_IMAGE: "Veuillez télécharger l'image verso"
          },
          SAVE_FAILED: "Échec de l'enregistrement des informations"
        },
        NATIONALITY_RESTRICTION:
          "Nous ne proposons pas nos services aux résidents de certaines juridictions telles que le Canada, la Malaisie, la Roumanie, Singapour, les États-Unis et aux juridictions figurant sur les listes de sanctions du GAFI et de l'UE/ONU."
      }
    },
    BANK: {
      TITLE: 'Banque',
      ACCOUNT_TYPE: 'Type de compte',
      BANK_NAME: 'Nom de la banque',
      ACCOUNT_NUMBER: 'Numéro de compte',
      ACCOUNT_NAME: 'Nom du compte',
      DIGITAL_CURRENCY_ADDRESS: 'Adresse de monnaie numérique',
      STATUS: 'Statut',
      ADD_BANK_BTN: 'Ajouter une banque',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: 'Banque ajoutée avec succès',
          BANK_UPDATED: 'Banque mise à jour avec succès'
        },
        ERROR: {
          ADD_FAILED: "Échec de l'ajout de la banque",
          UPDATE_FAILED: 'Échec de la mise à jour de la banque',
          UPDATE_STATE_FAILED: 'Échec de la mise à jour du statut de la banque',
          REQUIRED_FIELD: 'Veuillez saisir {field}'
        }
      },
      STATUS_TEXT: {
        ENABLED: 'Activer',
        DISABLE: 'Désactiver'
      },
      DISABLE_CONFIRM: 'Êtes-vous sûr de vouloir désactiver ce compte bancaire ?',
      DIALOG: {
        TITLE: 'Explication',
        CONFIRM: 'Confirmer',
        CANCEL: 'Annuler'
      },
      ADD_BANK: {
        TITLE: 'Ajouter une banque',
        ACCOUNT_TYPE: {
          LABEL: 'Type de compte',
          PLACEHOLDER: 'Veuillez sélectionner'
        },
        CURRENCY: {
          LABEL: 'Devise',
          PLACEHOLDER: 'Veuillez sélectionner'
        },
        BANK_NAME: {
          LABEL: 'Nom de la banque',
          PLACEHOLDER: 'Veuillez saisir le nom de la banque'
        },
        BANK_CODE: {
          LABEL: 'Code bancaire',
          PLACEHOLDER: 'Veuillez saisir'
        },
        ACCOUNT_NUMBER: {
          LABEL: 'Numéro de compte',
          PLACEHOLDER: 'Veuillez saisir'
        },
        ACCOUNT_NAME: {
          LABEL: 'Nom du compte',
          PLACEHOLDER: 'Veuillez saisir'
        },
        DIGITAL_CURRENCY_ADDRESS: {
          LABEL: 'Adresse de monnaie numérique',
          PLACEHOLDER: "Veuillez saisir l'adresse de monnaie numérique"
        },
        IFSC: {
          LABEL: 'IFSC',
          PLACEHOLDER: 'Veuillez saisir le code IFSC'
        },
        CITY: {
          LABEL: 'Ville',
          PLACEHOLDER: 'Veuillez saisir la ville'
        },
        MOBILE: {
          LABEL: 'Numéro de téléphone',
          PLACEHOLDER: 'Veuillez saisir',
          HINT: '12 chiffres, commençant par 2541 ou 2547',
          HINT_KES: '12 chiffres, commençant par 2541 ou 2547',
          HINT_EGP: '11 chiffres, commençant par 01'
        },
        SAVE: 'Enregistrer',
        ACCOUNT_TYPES: {
          DIGITAL_CURRENCY: 'Monnaie numérique',
          BANK_CARD: 'Carte bancaire',
          PERFECT_MONEY: 'PerfectMoney'
        }
      }
    },
    PAY_OUT: {
      TITLE: 'Paiement',
      DESCRIPTION:
        'Utilisez ce formulaire pour demander un nouveau paiement, nous vérifierons et vous contacterons pour les étapes suivantes',
      NOTE_TITLE: 'Compte de Trading',
      NOTE: 'Note',
      NOTE_1: 'TOUTES LES TRANSACTIONS DOIVENT ÊTRE FERMÉES, Y COMPRIS LES ORDRES EN ATTENTE.',
      NOTE_2:
        'Veuillez attendre au moins 15 minutes après avoir fermé votre dernière transaction pour demander un paiement.',
      NOTE_3: 'Le montant minimum pour un paiement éligible est de 50.',
      NOTE_4:
        'Impossible de trader pendant le processus de retrait. Vous pouvez continuer à trader une fois le retrait terminé.',
      TRADING_ACCOUNT: 'Compte de Trading',
      PROP_TRADER_ACCOUNT: 'Compte Prop Trader',
      CHOOSE_FUNDED_ACCOUNT_LOGIN_ID: "Choisir l'ID de connexion du compte déposé",
      SELECT_ACCOUNT: 'Choisir le compte',
      AVAILABLE_CASH: 'Montant de liquidités disponible :',
      SUBMIT: 'Soumettre',
      MESSAGES: {
        SELECT_ACCOUNT: 'Veuillez sélectionner un compte',
        SUCCESS: 'Demande soumise avec succès',
        ERROR: 'Échec de la soumission de la demande'
      },
      ACCOUNT_NOT_AVAILABLE: "Ce compte n'est pas disponible pour le paiement",
      REASON: 'Raison',
      ACCOUNT_AVAILABLE: 'Ce compte peut être utilisé pour le paiement',
      PAYOUT_NOT_AVAILABLE: {
        TITLE: 'Paiement non disponible',
        DESCRIPTION:
          "Vous n'avez pas encore complété de défi, vous ne pouvez donc pas demander de paiement.<br/>Commencez le défi maintenant — une fois terminé, vous aurez accès complet aux paiements de profits réels.",
        PRIMARY_BUTTON_TEXT: 'Commencer le défi'
      }
    }
  },
  PROMOTIONS: {
    TITLE: 'Promotions',
    PROMOTION: {
      TIME_LABEL: "Période d'activité :",
      DETAIL_TITLE: 'Détail',
      MONDAY: 'Lundi',
      TUESDAY: 'Mardi',
      WEDNESDAY: 'Mercredi',
      THURSDAY: 'Jeudi',
      FRIDAY: 'Vendredi',
      SATURDAY: 'Samedi',
      SUNDAY: 'Dimanche'
    },
    DETAIL: {
      PARTICIPATE_BTN: 'Participer maintenant',
      RECEIVE_BTN: 'Recevoir',
      RECEIVE_SUCCESS: 'Reçu avec succès',
      RECEIVE_SUCCESS_WITH_COUNTDOWN:
        'Reçu avec succès, redirection vers la page de défi dans {seconds}s',
      RECEIVE_FAILED:
        'Échec de réception, tous les coupons ont été collectés ou la période de collecte est passée'
    }
  },
  MY_BILLING: {
    TITLE: 'Ma Facturation',
    TABS: {
      ALL: 'TOUS',
      WAITING: 'EN ATTENTE',
      SUCCESS: 'RÉUSSI',
      FAIL: 'ÉCHEC'
    },
    LABELS: {
      PAY: 'Payer',
      PROP_TRADER_CHALLENGE: 'Défi Prop Trader',
      ACCOUNT_SIZE: 'Taille du compte',
      PROFORMA_NO: 'N° de proforma',
      DATES: 'Dates :',
      AMOUNT_TO_PAY: 'Montant à payer',
      ORDER: 'Commande',
      ACCOUNT: 'Compte'
    },
    BUTTONS: {
      PAY: '$',
      ADD_CHALLENGE: 'Ajouter un défi'
    }
  },
  MY_COUPONS: {
    TITLE: 'Mes Coupons',
    TABS: {
      REFERRAL: 'Coupon de parrainage',
      LOYALTY: 'Coupon de fidélité',
      VIP: 'Coupon VIP'
    },
    STATUS: {
      VALID: 'Valide',
      USED: 'Utilisé',
      EXPIRED: 'Expiré'
    },
    LABELS: {
      INVITE_LINK: "Lien d'invitation :",
      ACCOUNT_SIZE: 'Taille du compte :',
      EXPIRE_TIME: "Date d'expiration :",
      COUPON: 'Coupon',
      NO_DATA: 'Aucune donnée'
    },
    DESCRIPTION: {
      REFERRAL:
        "Coupon d'ami, vous pouvez inviter des amis, et lorsque votre ami effectue un achat avec succès, vous et votre ami recevrez des coupons d'ami.",
      LOYALTY:
        "Coupon de récompense de fidélité.V Prop Trader évalue la fidélité des utilisateurs et offre des coupons aux utilisateurs fidèles de la plateforme. Vous pourriez recevoir des coupons dans les cas suivants : échec d'un défi, avis excellent sur V Prop Trader sur les réseaux sociaux ou autres promotions de la plateforme.",
      VIP: 'Coupon exclusif VIP.V Prop Trader établit des coopérations stratégiques avec de nombreuses communautés. Les clients recommandés par les partenaires stratégiques de V Prop Trader recevront des coupons exclusifs VIP.'
    },
    INVITE_QR_CODE: {
      INVITE_TEXT:
        "Rejoins [[highlight]]V Prop Trader[[/highlight]] et obtiens 2 comptes gratuits à l'achat d'un",
      SCAN_QR_CODE: '1. Scannez le QR code',
      REGISTER_AND_GET: '2. Inscrivez-vous et commencez votre défi',
      SAVE_THIS_PICTURE: 'Enregistrer cette image'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: 'Pas encore de messages push',
    SUCCESS_WITHDRAW: '{userName} a retiré ${payoutAmount} avec succès'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: 'Historique des dépôts',
    DATE_RANGE: {
      START_TIME: 'Date de début',
      DEADLINE: 'Date de fin'
    },
    TABLE: {
      DATE: 'Date',
      CURRENCY: 'Devise',
      AMOUNT: 'Montant',
      STATUS: 'Statut'
    },
    BUTTONS: {
      ADD: 'Ajouter'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: 'Ajouter des fonds',
    OPTIONS: {
      USDT: 'USDT-TRC20',
      LOCAL_TRANSFER: 'Transfert local'
    },
    BUTTONS: {
      SHOW_ALL: 'Afficher tout'
    },
    LOCAL_TRANSFER: {
      TITLE: 'Transfert local',
      NOTICE:
        "Une fois que vous avez effectué le transfert, veuillez compléter le formulaire ci-dessous et joindre une capture d'écran ou une photo de votre reçu de transfert. Veuillez vous assurer que votre nom complet, votre numéro de compte et le montant du transfert sont clairement visibles sur le reçu de transfert afin que nous puissions traiter votre transfert.",
      BANK_NAME: 'Nom de la banque',
      ACCOUNT_TITLE: 'Titre du compte',
      ACCOUNT_NUMBER: 'Numéro de compte',
      TRANSFER_SCREENSHOT: "Capture d'écran du transfert",
      UPLOAD_MORE: 'Ajouter une autre',
      AMOUNT: 'Veuillez saisir le montant',
      AMOUNT_PLACEHOLDER: 'Veuillez saisir',
      EXCHANGE_RATE: 'Le taux de change actuel est',
      ACTUAL_AMOUNT: 'Après la réussite du transfert, vous recevrez',
      MINIMUM_AMOUNT: 'Le montant minimum de transfert est',
      SUBMIT: 'Soumettre',
      SUCCESS: 'Soumis avec succès',
      CONFIRM:
        'Une fois que vous aurez réussi le défi et gagné des profits, vous pourrez recevoir 80% de vos profits de trading plus un remboursement complet des frais de défi.\nÊtes-vous sûr de vouloir renoncer à cette opportunité ?',
      ERRORS: {
        SCREENSHOT_REQUIRED: "Veuillez télécharger une capture d'écran du transfert",
        AMOUNT_REQUIRED: 'Veuillez saisir un montant',
        MINIMUM_AMOUNT: '{minAmount} est le montant minimum de transfert',
        MAX_SCREENSHOTS: "Vous pouvez télécharger un maximum de 3 captures d'écran",
        SUBMIT_FAILED: 'Échec de la soumission'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: 'Dépôt',
      HOW_TO_DEPOSIT: 'Comment déposer',
      NOTICE_ITEMS: {
        STEP_1: '1. Complétez le formulaire ci-dessous et cliquez sur "soumettre"',
        STEP_2: '2. Vous serez redirigé vers une nouvelle fenêtre',
        STEP_3: '3. Suivez les instructions dans la nouvelle fenêtre pour compléter le paiement'
      },
      AMOUNT: {
        LABEL: 'Veuillez saisir le montant',
        PLACEHOLDER: 'Le montant minimum de dépôt est de {minAmount} USD'
      },
      EXCHANGE_RATE: 'Taux de change',
      REAL_AMOUNT: 'Montant réel',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: 'Soumettre',
      ERRORS: {
        AMOUNT_REQUIRED: 'Veuillez saisir un montant',
        MINIMUM_AMOUNT: 'Le montant minimum de dépôt est de {minAmount} USD'
      },
      SUCCESS: 'Soumis avec succès',
      FAILED: 'Échec de la soumission'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: 'Historique des retraits',
    DATE_RANGE: {
      START_TIME: 'Date de début',
      DEADLINE: 'Date de fin'
    },
    TABLE: {
      DATE: 'Date',
      ACCOUNT_NO: 'N° de compte',
      AMOUNT: 'Montant',
      STATUS: 'Statut',
      USDT_ADDRESS: 'Adresse USDT'
    },
    BUTTONS: {
      ADD: 'Ajouter'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: 'Ajouter un retrait de fonds',
    ACCOUNT: {
      LABEL: 'Compte',
      PLACEHOLDER: 'Veuillez sélectionner un compte'
    },
    AMOUNT: {
      LABEL: 'Veuillez saisir le montant',
      PLACEHOLDER: 'Veuillez saisir le montant du retrait'
    },
    EXCHANGE_RATE: 'Taux de change',
    REAL_AMOUNT: 'Montant réel',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    WITHDRAW_FEE:
      'Une commission fixe de ${withdrawFee} sera appliquée à chaque transaction de retrait. Veuillez confirmer le montant du retrait avant de soumettre.',
    SUBMIT: 'Soumettre',
    SUCCESS: 'Demande de retrait soumise avec succès',
    FAILED: 'Échec de la demande de retrait',
    ERRORS: {
      AMOUNT_REQUIRED: 'Veuillez saisir un montant',
      MINIMUM_AMOUNT: 'Le montant minimum de retrait est de {minAmount} USD',
      PLEASE_SELECT_CURRENCY: 'Veuillez sélectionner une devise'
    }
  },
  FAQ: {
    TITLE: 'Foire aux questions',
    SEARCH_PLACEHOLDER: 'Veuillez saisir votre question',
    CHAT: 'Chat en direct',
    MY_TICKET: 'Mon ticket'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: 'Connexion réseau rétablie',
      OFFLINE: 'Connexion réseau perdue, certaines fonctionnalités peuvent être indisponibles',
      OFFLINE_LIMITED: 'Vous êtes actuellement hors ligne, certaines fonctionnalités sont limitées',
      REDIRECT_HOME: "Connexion réseau perdue, redirection vers la page d'accueil",
      OPERATION_FAILED: "Connexion réseau perdue, l'opération ne peut pas être effectuée",
      CHECK_SETTINGS: 'Erreur de connexion réseau, veuillez vérifier vos paramètres réseau',
      REQUEST_FAILED: 'Erreur de connexion réseau, échec de la requête',
      SLOW: 'Le réseau est lent, veuillez patienter...',
      TIMEOUT: "Délai d'attente réseau dépassé, veuillez réessayer",
      CHUNK_LOAD_FAILED: 'Échec du chargement des ressources, veuillez vérifier votre réseau',
      RETRY: 'Réessayer',
      TIMEOUT: "Délai d'attente réseau dépassé, veuillez réessayer"
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT:
      'Obtenez la meilleure expérience de trading avec notre application mobile. Téléchargez-la maintenant pour des fonctionnalités améliorées et un trading fluide en déplacement.',
    ERRORS: {
      FETCH_FAILED: "Échec de l'obtention du lien de téléchargement",
      LINK_NOT_AVAILABLE: 'Lien de téléchargement non disponible',
      HANDLE_FAILED: 'Échec du traitement du téléchargement'
    }
  },
  PRIVACY_POLICY: {
    TITLE: 'Politique de confidentialité',
    CONTENT: {
      LOADING_ERROR: 'Échec du chargement du contenu de la politique de confidentialité'
    }
  },
  GUIDE: {
    STEP01: {
      TITLE: 'Prop Trader',
      DESC: "Prop Trader est une plateforme d'évaluation de trading forex avec [[highlight]]les frais de participation les plus bas au monde[[/highlight]], aidant les traders à obtenir des comptes financés grâce à des défis d'évaluation.",
      NEXT_BTN: 'Suivant',
      LI01: "Récompense jusqu'à 80% des profits simulés",
      LI02: 'Frais remboursables',
      LI03: 'Sessions de coaching de performance',
      LI04: 'Tous les outils et services de trading'
    },
    STEP02: {
      TITLE: 'Participation facile',
      DESC: "Les utilisateurs n'ont besoin de payer que des frais de défi minimaux de [[highlight]]$19.8, ce qui représente un seuil plus bas que les autres plateformes de trading et ne nécessite aucune perte de capital[[/highlight]]",
      NEXT_BTN: 'Suivant',
      DESC1:
        'Ceux-ci incluent – Objectif de profit, Perte quotidienne maximale, Perte maximale, Jours de trading minimum',
      CARD_STEP_01: 'ÉTAPE 01',
      CARD_STEP_01_TITLE: 'Phase de défi',
      CARD_STEP_LI_01: 'Objectif de profit 10%',
      CARD_STEP_LI_02: 'Perte maximale 10%',
      CARD_STEP_LI_03: 'Perte quotidienne maximale 5%',
      CARD_STEP_LI_04: 'Jours de trading minimum 4',
      CARD_STEP_02: 'ÉTAPE 02',
      CARD_STEP_02_TITLE: "Phase d'évaluation",
      CARD_STEP_02_LI_01: 'Objectif de profit 5%'
    },
    STEP03: {
      TITLE: 'Taux de réussite élevé',
      DESC: "[[highlight]]80%[[/highlight]] des traders passent le défi de la deuxième étape pour obtenir [[highlight]]jusqu'à 200 000 $[[/highlight]] de financement.",
      NEXT_BTN: 'Suivant',
      BTN: 'Commencer',
      CARD_STEP_03: 'ÉTAPE 03',
      CARD_TITLE: 'Devenir un Prop Trader',
      CARD_LI_01: "Pas d'objectif de profit",
      CARD_LI_02: 'Perte maximale 10%',
      CARD_LI_03: 'Perte quotidienne maximale 5%',
      CARD_LI_04: 'Obtenir un remboursement'
    },
    STEP04: {
      TITLE: 'Options de paiement pratiques',
      DESC: "Tous les paiements peuvent être demandés via Rise, prenant en charge jusqu'à 4 méthodes de paiement, [[highlight]]Easypaisa, JazzCash, USDT, transfert bancaire local[[/highlight]]",
      NEXT_BTN: 'Suivant'
    },
    STEP05: {
      TITLE: 'Hautement reconnu par les utilisateurs',
      DESC: 'Rejoignez le choix de plus de [[highlight]]100 000 traders[[/highlight]] dans le monde entier.',
      APPLY_BTN: 'Postuler maintenant'
    }
  },
  MENU: {
    HOME: 'Accueil',
    LANGUAGE: 'Langue',
    BILLING: 'Facturation',
    ACCOUNT: 'Compte',
    PERSONAL: 'Personnel',
    ACADEMY: 'Académie',
    LEADERBOARD: 'Classement',
    FAQ: 'FAQ',
    CHAT: 'Chat',
    PROMOTIONS: 'Promotions',
    LOGOUT: 'Déconnexion',
    FREE_TRIAL: 'Essai gratuit',
    AFFILIATE: 'Affiliation',
    ABOUT_US: 'À propos de nous',
    DOWNLOAD: 'Télécharger'
  },
  HOME: {
    BANNER: {
      TITLE: 'Vos compétences. Grand profit',
      DESC: "Maîtrisez vos compétences de trading pour obtenir un compte jusqu'à 200 000 $ et jusqu'à 80% de vos profits simulés. Pas besoin de capital. Tradez avec nos fonds.",
      TRADERS: 'Traders',
      REVIEWS: 'Avis',
      ACHIEVABLE: 'Réalisable',
      PROFIT_TARGET: 'Objectifs de profit',
      HIGH_SUCCESS: 'Taux de réussite élevé',
      UP_TO: "Jusqu'à",
      SIMULATED_FUNDS: 'Fonds simulés',
      START_FROM: 'À partir de seulement',
      START_FROM_ONLY: 'À partir de seulement 19,8 $',
      VEBSON_LTD: 'V Prop Trader Ltd',
      REVIEWS70_GREAT: 'Avis70 Excellent',
      JOIN_TRADERS_COUNT: 'Rejoignez plus de 100 000 traders',
      NORMAL_TEXT: 'Votre compétence',
      BOLD_TEXT: ', Grand profit',
      SUBTITLE:
        'Nous finançons des traders comme vous pour tirer parti de vos compétences et réaliser de grands profits',
      AFFILIATE: {
        TITLE: "Rejoignez le plan d'affiliation",
        SUBTITLE: "Gagnez jusqu'à 20%",
        LEARN_MORE_BTN: 'En savoir plus'
      },
      FREE_2000: {
        TITLE_LINE1: 'Obtenir un compte de défi gratuit de 2000 $',
        TITLE_LINE2: 'compte de défi',
        SUBTITLE: 'Payez uniquement si vous réussissez',
        CLAIM_NOW_BTN: 'Réclamer maintenant'
      },
      BUY1GET1: {
        TITLE_PART1: 'Acheter 1',
        TITLE_PART2: 'Recevoir 1 Gratuit',
        SUBTITLE_LINE1: 'Disponible pour les défis de 2 000 $ à 50 000 $',
        SUBTITLE_LINE2: '12 mai – 15 juin',
        GET_IT_BTN: 'Obtenir'
      },
      SERVICE: {
        TITLE: 'Contactez votre gestionnaire de compte pour obtenir un compte gratuit de 1K $',
        BUTTON: 'Contacter le gestionnaire de compte',
        PROMOTION_MAIN_TITLE: 'Échangez un défi<br /><span class="highlight">$ 1K</span> gratuit',
        PROMOTION_SUBTITLE: 'Contactez votre gestionnaire de compte maintenant !',
        PROMOTION_BUTTON: 'Allons-y !'
      },
      FREE_1000: {
        TITLE_LINE1: 'Compte financé',
        TITLE_LINE2: '1000$ gratuitement',
        SUBTITLE: 'Nouveaux clients uniquement',
        CHALLENGE_NOW: 'Lancer le défi',
        PROMOTION_TITLE:
          'Gratuit <span class="highlight">$1000</span><br />Compte financé<br />Pour tous',
        PROMOTION_BUTTON: 'Allons-y !'
      },
      FUNDED2000: {
        TITLE_LINE1: 'Obtenez un financement de',
        TITLE_LINE2: '2000$ pour seulement',
        TITLE_LINE3: '9.99$!',
        SUBTITLE: 'Usage unique seulement',
        CHALLENGE_NOW: 'Lancer le défi'
      },
      STAR_FROM: {
        TITLE_LINE1: 'À partir de 9.99$',
        TITLE_LINE2: 'Le dernier prix du monde!',
        CHALLENGE_NOW: 'Relevez le défi maintenant',
        PROMOTION_GLOBAL_DEAL: 'Offre mondiale',
        PROMOTION_CHALLENGE_TITLE: 'DÉFI',
        PROMOTION_PRICE_TAG: 'Seulement <span class="price-tag-number">$ 9.99 !</span>',
        PROMOTION_BUTTON: 'Allons-y !'
      },
      PROMOTIONS_OFF: {
        TITLE:
          "[[large]]Promotion la plus grande[[/large]]</br>pour tous les défis</br>jusqu'à [[large]]50% de réduction[[/large]]",
        DESC: 'Seulement 100 places',
        BUTTON: "S'inscrire maintenant"
      },
      EXTRA_OFF50: {
        TITLE:
          'Jusqu\'à <span class="highlight">50%</span> de réduction +<br />Économies supplémentaires<br />Avec des coupons',
        BUTTON: 'Allons-y !'
      }
    },
    ACCOUNTSIZE: {
      TITLE: 'Choisissez votre taille de compte',
      CHALLENGE2: 'Défi en 2 phases',
      CHALLENGE2_TITLE: "Processus d'évaluation en 2 étapes",
      CHALLENGE1: 'Défi en 1 phase',
      CHALLENGE1_TITLE: "Processus d'évaluation en 1 étape",
      FREE: 'Essai gratuit',
      FREE_TITLE: "Une version abrégée d'un défi",
      DESC2:
        "Nous avons conçu un processus d'évaluation en 2 étapes basé sur certains objectifs de trading. Ceux-ci incluent - Objectif de profit, Perte quotidienne maximale, Perte maximale, Jours de trading minimum",
      DESC1:
        "Le défi en 1 phase est un modèle simple conçu pour aider les traders à atteindre le statut de compte financé avec des règles claires et des obstacles minimaux. Ce programme met l'accent sur la discipline et la cohérence, fournissant aux traders les outils pour réussir.",
      DESC_FREE:
        "Nous proposons un compte d'essai gratuit, qui est une version abrégée d'un défi. L'objectif de l'essai gratuit est de servir nos nouveaux clients pour voir comment cela fonctionne et évaluer leurs compétences de trading pour voir s'ils ont ce qu'il faut pour réussir un défi et une vérification.",
      START: 'Commencer',
      CHALLENGE_NOW: 'Défier maintenant',
      STEP: 'Étape',
      FINAL: 'Final',
      TRADING_CONDITION: 'Conditions de trading',
      CHALLENGE: 'Défi',
      TOAST: "La fonctionnalité est encore en cours d'amélioration",
      CHAT: 'Chat en direct',
      CHOOSE_YOUR_ACCOUNT_SIZE: 'Choisissez votre taille de compte',
      INSTANT: 'Instant',
      ONE_STEP: '1 étape',
      TWO_STEP: '2 étapes',
      CLIMBER: 'Grimpeur',
      ONE_PHASE: 'Une phase',
      TWO_PHASE: 'Deux phases',
      VBS_BASIC: 'V Basic',
      VBS_PRO: 'V Pro',
      LEVERAGE_1_100: 'Effet de levier 1:100',
      LEVERAGE_1_30: 'Effet de levier 1:30',
      OVERNIGHT_WEEKEND: 'Overnight et week-end',
      DURING_NEWS_RELEASES: 'Pendant les publications économiques',
      CHALLENGE_PHASE: 'Phase de défi',
      CHALLENGE_PHASE_DESC:
        "Le Défi V Prop Trader est conçu pour former les traders et les aider à maîtriser des habitudes de trading efficaces. Les participants démontrent leurs compétences en respectant nos Objectifs de Trading, qui sont basés sur des principes essentiels de gestion des risques. Après avoir réussi le Défi V Prop Trader, les traders passent à la phase d'évaluation.",
      EVALUATION_PHASE: "Phase d'évaluation",
      PROP_TRADER: 'Prop Trader',
      FEES: 'Frais',
      PROFIT_TARGET: 'Objectif de profit',
      MAX_DAILY_LOSS: 'Perte quotidienne max',
      MAX_TOTAL_LOSS: 'Perte totale max',
      MIN_TRADING_DAYS: 'Jours de trading min',
      CONSISTENCY_REWARDS: 'Récompenses de cohérence',
      REWARD_CYCLES: 'Cycles de récompense',
      TOTAL_PERIOD: 'Période totale',
      START_CHALLENGE: 'Commencer le défi',
      BUY_CHALLENGE: 'Acheter le défi',
      FOR_ACCOUNT: 'pour un compte de {balance}',
      BUY_ONE_GET_ONE_FREE: 'Achetez-en 1, recevez-en 1 gratuit',
      AVAILABLE_COUPON: 'Coupon disponible',
      PRICE_DESCRIPTION: 'Description du prix',
      PAY_FIRST_CHALLENGE: 'Payez uniquement {price} pour participer au premier défi.',
      PAY_AFTER_PASSING_STEP1: 'Payez uniquement après avoir passé le premier défi',
      PAY_ONLY_AFTER_PASSING_STEP1_SHORT: 'Payez uniquement après avoir passé le premier défi',
      PAY_AFTER_PASSING_STEP1_DETAIL:
        'Après le premier défi, vous pouvez participer au deuxième défi en payant {price}.'
    },
    GLOBAL_EARNINGS: {
      TITLE: 'Gains générés par les traders dans le monde',
      PAYOUT_CERTIFICATE: 'Certificat de paiement',
      TRADER_INFO: 'Informations du trader',
      TRADER_NAME: 'Nom du trader',
      TRADER_COUNTRY: 'Pays du trader'
    },
    WHY_CHOOSE_US: {
      TITLE: 'Pourquoi choisir V Prop Trader?',
      TRUSTPILOT: 'Trustpilot',
      CUMULATIVE_REVENUE: 'Revenu cumulé',
      TOP_EARNING_TRADER: 'Top-Earning Trader',
      VEBSON_USERS: 'Utilisateurs V Prop Trader',
      COUNTRIES_WORLDWIDE: 'Pays dans le monde',
      HIGH_SUCCESS_RATE: 'Taux de réussite élevé',
      RESET_ACCOUNT_RATE: 'Réinitialiser le compte'
    },
    TRADER_TESTIMONIALS: {
      TITLE: 'Ce que disent nos traders',
      PAYOUT: 'Paiement: ${amount}'
    },
    COMMUNITY_REVIEWS: {
      TITLE: 'Écoutez nos communautés',
      TRUSTPILOT: 'Trustpilot',
      RATING_SCORE: '{score}/5 {count} Avis',
      RATING: 'Avis { rating } / 5 basé sur',
      READ_MORE: 'Lire plus',
      READ_LESS: 'Lire moins'
    },
    TRADING_PLATFORMS: {
      TITLE: 'Meilleure Plateforme de Trading',
      SUBTITLE: 'Renforcez votre succès sur toutes les principales plateformes de trading'
    },
    CONTACT: {
      TITLE: 'Contactez-nous',
      REGISTERED_ADDRESS: 'Adresse enregistrée',
      COMPANY_NAME: 'Nom de la société'
    },
    TERMS: {
      PLEASE_CHECK: 'Veuillez vérifier',
      TERMS_OF_USE: "Conditions d'Utilisation",
      FOR_DETAILED_INFO: 'pour des informations détaillées',
      TITLE: "Conditions d'Utilisation dans un Environnement Entièrement Simulé",
      instantMessageTitle1: '1. Discipline et Régularité',
      instantMessageContent1:
        '1.1 Tout est question de discipline et de régularité.<br/>Pas besoin de se précipiter - on ne construit pas une vie en un jour. Vous avez tout le temps nécessaire pour trader et progresser régulièrement. Un trading dynamique et constant est la clé du succès à long terme.<br/>',
      instantMessageTitle2: '2. Comportement et Règles de Trading',
      instantMessageContent2:
        "2.1 Nous proposons un Compte Instantané qui vous donne un accès direct pour devenir Prop Trader. En cas de violation de l'une des règles énumérées dans cette section, toutes les positions ouvertes seront clôturées, le compte sera résilié, et tous les droits à des récompenses seront perdus.<br/><br/>2.2 Limite Maximale de Perte Quotidienne (3%)<br/>Votre perte quotidienne ne doit pas dépasser 3% du solde initial. Cela inclut à la fois les trades clôturés et les pertes flottantes actuelles. Le calcul est :<br/>Perte Quotidienne Actuelle = Résultat des positions clôturées du jour + Résultat des positions ouvertes.<br/><br/>2.3 Limite Maximale de Perte Trailing (5%)<br/>Votre equity de compte ne doit jamais tomber en dessous de 95% du solde initial. Cette limite s'applique à tout moment, commissions et swaps inclus. Descendre en dessous de ce niveau entraîne une disqualification automatique.<br/><br/>2.4 Restrictions sur le Garder des Positions le Week-end et le Trading d'Actualités<br/>Sur les comptes Zero Master, vous n'êtes pas autorisé à garder des trades pendant le week-end ou lors d'actualités à fort impact. Les trades ne doivent pas être ouverts ou gardés 10 minutes avant et après les actualités programmées à fort impact (fenêtre totale de 20 minutes) pour les devises concernées. Source : Calendrier d'actualités FXStreet.<br/><br/>2.5 Limitations de Stratégie de Trading<br/>Tradez comme vous le souhaitez dans la limite du raisonnable. Cependant, les éléments suivants sont strictement interdits :<br/><br/>Trading de gap<br/>Trading haute fréquence<br/>Spamming de serveur<br/>Arbitrage de latence<br/>Stratégies de couverture et d'arbitrage<br/>Scalping de ticks<br/>Copie de trading<br/>Gestion de trading par des services tiers.<br/><br/>L'utilisation d'EA tiers est autorisée uniquement pour la gestion de trades ou de risques. Toute autre utilisation entraînera le refus des récompenses et la résiliation du compte.<br/><br/>2.6 Exigence de Score de Cohérence (15%)<br/>Votre jour le plus rentable ne doit pas dépasser 15% de votre profit total. Si vous dépassez cette limite,<br/>vous pouvez continuer à trader jusqu'à ce que votre score de cohérence soit atteint.<br/><br/>2.7 Limite de Risque Maximum par Trade (1%)<br/>À aucun moment votre perte flottante ne doit dépasser 1% de la taille de votre compte. Le non-respect de cette règle<br/>entraînera la résiliation du compte.<br/><br/>2.8 Minimum 7 Jours Rentables par Cycle de 30 Jours<br/>Chaque période de 30 jours (à partir de votre premier trade) doit contenir au moins 7 jours rentables,<br/>chacun de ces jours atteignant un minimum de 0.25% de profit. Si cette condition n'est pas remplie,<br/>votre compte sera considéré comme violant les règles.",
      instantMessageTitle3: '3. Identifiants de Compte',
      instantMessageContent3:
        "3.1 Vous recevrez vos identifiants de connexion immédiatement après l'achat de l'évaluation. Ne modifiez pas ces identifiants. Cela entraînerait la suspension du compte.<br/><br/>3.2 Les traders doivent trader de manière indépendante. L'utilisation de fournisseurs de signaux, copieurs de trades ou services de gestion est interdite. Nous surveillons tous les comptes de près et nous nous réservons le droit de suspendre tout compte en cas de violation.",
      instantMessageTitle4: '4. Récompenses',
      instantMessageContent4:
        "4.1 Paiements Bimensuels avec Partage des Bénéfices à 95%<br/>Vous pouvez demander un paiement de récompense 14 jours après votre premier trade, à condition de remplir tous les critères suivants :<br/><br/>• 4.1.1 Vous avez atteint le score de régularité de 15% (voir règle 2.6)<br/>• 4.1.2 Les premiers 3% de bénéfices restent sur le compte comme coussin de sécurité<br/>• 4.1.3 Votre plus grosse perte ne dépasse pas votre plus gros gain. Si c'est le cas, vous devez continuer à trader jusqu'à ce que ce soit corrigé.<br/><br/>",
      instantMessageTitle5: '5. Politique de Remboursement',
      instantMessageContent5: "5.1 Tous les frais d'évaluation sont non remboursables.<br/>",
      instantMessageTitle6: "6. Surveillance de l'Adresse IP",
      instantMessageContent6:
        "6.1 Vous êtes autorisé à trader depuis n'importe où dans le monde. Cependant, nous surveillons l'activité IP pour garantir des schémas d'utilisation normaux et réalistes.<br/>6.2 Si nous détectons des changements IP suspects, nous pouvons demander une vérification de localisation, qui peut inclure :<br/><br/>Carte d'embarquement ou billet d'avion<br/>Cachet de passeport<br/>Vérification vidéo en direct à votre emplacement actuel<br/>Ceci est fait pour protéger l'intégrité du compte.<br/><br/>Besoin d'aide ?<br/>Pour le support ou des questions, veuillez contacter : ",
      step1MessageTitle1: "1. It's All About Discipline And Consistency.",
      step1MessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      step1MessageTitle2: '2. Trading Behaviour and Rules',
      step1MessageContent2: `We offer a 1-Step Evaluation course which is based on Challenge Phase, which you need to pass to become a Prop trader aka funded trader. It's crucial that you have a dynamic trading system & risk management profile to pass the evaluation course.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>
        2.1. The Challenge Phase (Phase I)<br/>
        The Challenge phase is to test your trading skills while defining yourself as a trader. During the student phase, you must achieve a profit target of 10% without breaching any other rule and have 4 minimum trading days.
        <br/><br/>
        2.2. 4% Maximum Daily Loss Limit<br/>
        This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 4% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
        <br/>
        Current daily loss = results of closed positions of this day + result of open positions.<br/>
        <br/><br/>
        2.3. 6% Maximum Loss Limit<br/>
        The Maximum Loss Limit is the amount the equity or balance can't go below. This rule is set to 6% of the initial account size. For example, if the trader has a $100.000 account and the Maximum Loss Limit is 6%, the equity or balance can't go below $94.000 at any moment.
        <br/><br/>
        2.4. The Pro Account allows trading during high-impact news events and supports overnight and weekend holding — perfect for experienced traders who need greater flexibility.
        <br/>
        In contrast, the Basic Account restricts news-time trading and does not permit overnight or weekend positions, offering a more conservative risk framework for beginners.
        <br/><br/>
        2.4.1. During the Evaluation<br/>
        You are allowed to hold trades over the weekend and trade during the news in the evaluation stage.
        <br/><br/>
        2.4.2. During the Funded<br/>
        The Pro Account allows news-time trading, overnight, and weekend holding.<br/>
        The Basic Account does not support these features
        <br/><br/>
        2.5. Trading Strategy<br/>
        Trade the way you want. Use an "EA", hold during news, hold trades over the weekend and trade lot sizes as big as the leverage allows for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with V Prop Trader will result in account termination. This will lead to a denial of the evaluation or reward and closure of the account.
        <br/><br/>
        Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.`,

      step1MessageTitle3: '3. Account Credentials',
      step1MessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/>',

      step1MessageTitle4: '4. Rewards',
      step1MessageContent4:
        '4.1. Bi-Weekly Reward + 80% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Prop Trader Account, with a 80% reward split<br/>',

      step1MessageTitle5: '5. Refunds',
      step1MessageContent5:
        'your fee will be reimbursed to you when you successfully pass the Prop Trader Challenge with the first Reward withdrawal on your Prop Trader Account.<br/>',

      step1MessageTitle6: '6. IP Address',
      step1MessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.',
      step2MessageTitle1: "1. It's All About Discipline And Consistency.",
      step2MessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      step2MessageTitle2: '2. Trading Behaviour and Rules',
      step2MessageContent2: `We offer a 2-Step Evaluation course which is based on two phases, Challenge and Evaluation, which you need to pass to become a prop trader aka funded trader. It's crucial that you have a dynamic trading system & risk management profile to pass the evaluation phase.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>
              2.1. The Challenge Phase (Phase I)<br/>
      The challenge phase is to test your trading skills while defining yourself as a trader. During the student phase, you must achieve a profit target of 10% without breaching any other rule and have 4 minimum trading days.
      <br/><br/>
      2.2. The Evaluation Phase (Phase II)<br/>
      The practitioner phase is just to confirm the results and outcomes of the student phase. During the practitioner phase, you must achieve a profit target of 5% without breaching any other rule and have 4 minimum trading days.
      <br/><br/>
      2.3. 5% Maximum Daily Loss Limit<br/>
      This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 5% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
      <br/> 
      Current daily loss = results of closed positions of this day + result of open positions.
      <br/><br/>
      2.4. 10% Maximum Loss Limit<br/>
      The Maximum Loss Limit is the amount the equity or balance can't go below. This rule is set to 10% of the initial account size. For example, if the trader has a $100.000 account and the Maximum Loss Limit is 10%, the equity or balance can't go below $90.000 at any moment.
      <br/><br/>
      2.5.The Pro Account allows trading during high-impact news events and supports overnight and weekend holding — perfect for experienced traders who need greater flexibility.
            <br/>
      In contrast, the Basic Account restricts news-time trading and does not permit overnight or weekend positions, offering a more conservative risk framework for beginners.
      <br/><br/>
      2.5.1. During the Challenge and Evaluation Phase<br/>
      You are allowed to hold trades over the weekend and trade during the news in the evaluation stage.
      <br/><br/>
      2.5.2. During the Funded<br/>
      The Pro Account allows news-time trading, overnight, and weekend holding.<br/>
      The Basic Account does not support these features.<br/>
      We do not support purposely trading news and it will lead to a termination.
      <br/><br/>
      2.6. Trading Strategy<br/>
      Trade the way you want. Use an "EA", hold during news, hold trades over the weekend and trade lot sizes as big as the leverage allows for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with V Prop Trader will result in account termination. This will lead to a denial of the evaluation or reward and closure of the account.
      <br/><br/>
      Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.
        `,

      step2MessageTitle3: '3. Account Credentials',
      step2MessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/>',

      step2MessageTitle4: '4. Rewards',
      step2MessageContent4:
        '4.1. Bi-Weekly Reward + 80% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Prop Trader Account, with a 80% reward split<br/>',

      step2MessageTitle5: '5. Refunds',
      step2MessageContent5:
        'your fee will be reimbursed to you when you successfully pass the Prop Trader Challenge with the first Reward withdrawal on your Prop Trader Account.<br/>',

      step2MessageTitle6: '6. IP Address',
      step2MessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.'
    },
    FREE1K: {
      FREE1K: 'Terms & Conditions – $1000 Prop Trader Challenge',
      free1kMessageTitle1: '1. Promotion Overview',
      free1kMessageContent1: `VProp Trader is launching a special Prop Trader Challenge where eligible participants will 
receive a <b>$1,000 challenge account</b>. This is a <b>2-step challenge</b>, and the promotion is limited 
in availability. All participants must comply with the terms and conditions outlined below`,
      free1kMessageTitle2: '2. Eligibility',
      free1kMessageContent2: `• This promotion is available to new customers who have completed <b>KYC verification</b>.<br/>
• <b>Each person is allowed to participate only once</b>.<br/>
• KYC must be completed <b>before</b> account activation.<br/>
• Any attempt to bypass this using multiple accounts or devices will result in <b>disqualification</b>.`,
      free1kMessageTitle3: '3. Device and IP Policy',
      free1kMessageContent3: `To ensure fairness and platform integrity:<br/><br/>
• <b>Each device can register only one account</b>.<br/>
• The same device must not be linked to any other user.<br/>
• Login IP and MT5 server IP must be unique and not associated with other 
participants.<br/>
• The IP address used to claim the o2er must match the IP used to access MT5. If  there is a discrepancy, users may be required to provide valid travel  documentation or video proof of their current location for verification purposes.<br/>
• If a device or IP is detected to be shared, <b>the account will be disqualified</b> and 
<b>withdrawals will be denied</b>.`,
      free1kMessageTitle4: '4. Challenge Period',
      free1kMessageContent4: `• The account is valid for <b>30 calendar days</b> starting from the time it is issued.<br/>
• Within these 30 days, the user must <b>complete the challenge and initiate a 
withdrawal</b>.<br/>
• If no withdrawal is initiated within 30 days, the challenge <b>automatically fails</b>.<br/>`,
      free1kMessageTitle5: '5. Withdrawal Rules',
      free1kMessageContent5: `• <b>Withdrawals can only be made once</b>.<br/>
• The <b>maximum withdrawal amount is $20</b>.<br/>
• Withdrawal can be initiated only when profits exceed <b>$50</b>.<br/>
• Withdrawal method: <b>Bank transfer only</b>.<br/>
• Withdrawals via USDT or any other cryptocurrency are <b>not supported</b>.<br/>
• After a withdrawal is made, the challenge is considered <b>complete and closed</b>.<br/>
• Any withdrawal attempts that violate the terms will be <b>denied</b>.<br/>`,
      free1kMessageTitle6: '6. General Terms & Conditions',
      free1kMessageContent6: `• KYC is mandatory before receiving the challenge account.<br/>
• Account size for this promotion is <b>$1,000</b>.<br/>
• This is a <b>2-Step Evaluation Challenge</b>.<br/>
• VProp Trader reserves the right to <b>modify, suspend, or cancel</b> the promotion at any 
time.<br/>
• Any <b>fraudulent behavior or policy violation</b> will result in disqualification.<br/>
• All decisions made by VProp Trader are <b>final and binding</b>.`
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Défi Prop Trader',
    TRADING_CONDITION: 'Conditions de trading',
    ACCOUNT_BALANCE: 'Solde du compte (USD)',
    STEP_01: 'Étape 01',
    STEP_02: 'Étape 02',
    STEP_03: 'Étape 03',
    FEES: 'Frais',
    PROFIT_TARGET: 'Objectif de profit',
    MAX_DAILY_LOSS: 'Perte quotidienne maximale {percent}',
    MAX_TOTAL_LOSS: 'Perte totale maximale {percent}',
    MIN_TRADING_DAYS: 'Jours de trading minimum',
    TOTAL_TRADING_PERIOD: 'Période totale de trading',
    CHALLENGE: 'Défi'
  },
  STEP: {
    TITLE: 'Comment fonctionne le défi Prop Trader',
    DESC: "Réussissez la Phase de Défi et la Phase d'Évaluation pour devenir un Prop Trader.",
    DESC_PHASE_ONE: 'Réussissez la Phase de Défi pour devenir un Prop Trader.',
    STEP: 'Étape 0',
    STEP_01: {
      PROFIT_TARGET: 'Objectif de profit {percent}',
      MAX_LOSS: 'Perte maximale {percent}',
      MAX_DAILY_LOSS: 'Perte journalière maximale {percent}',
      MIN_TRADING_DAYS: 'Jours de trading minimum {days}'
    },
    STEP_02: {
      PROFIT_TARGET: 'Objectif de profit {percent}',
      MAX_LOSS: 'Perte maximale {percent}',
      MAX_DAILY_LOSS: 'Perte journalière maximale {percent}',
      MIN_TRADING_DAYS: 'Jours de trading minimum {days}'
    },
    STEP_03: {
      PROFIT_TARGET: "Pas d'objectif de profit",
      MAX_LOSS: 'Perte maximale {percent}',
      MAX_DAILY_LOSS: 'Perte journalière maximale {percent}',
      MIN_TRADING_DAYS: 'Obtenir un remboursement'
    },
    CHALLENGE_PHASE: 'Phase de Challenge',
    CHALLENGE_PHASE_DESC:
      "Le Challenge V Prop Trader est conçu pour éduquer les traders et les aider à maîtriser des habitudes de trading efficaces. Les participants démontrent leurs compétences en respectant nos Objectifs de Trading, qui sont basés sur des principes essentiels de gestion des risques. Après avoir réussi le Challenge V Prop Trader, les traders passent à la phase d'évaluation.",
    EVALUATION_PHASE: "Phase d'Évaluation",
    EVALUATION_PHASE_DESC:
      "La phase d'évaluation confirme les compétences que les traders ont démontrées pendant le Challenge V Prop Trader. Dans cette phase, les Objectifs de Trading sont simplifiés, avec l'Objectif de Profit réduit de moitié, tandis que les Règles de Perte Maximale restent inchangées. Après avoir réussi, les traders sont reconnus comme Traders Prop.",
    BECOME_PROP_TRADER: 'Devenez un Trader Prop',
    BECOME_PROP_TRADER_DESC:
      'En réussissant les deux phases, les traders démontrent leur maîtrise du trading. En tant que Trader Prop, ils ont accès à un compte de trading financé, leur permettant de trader et de gagner des profits. De plus, les Traders Prop sont éligibles à un remboursement des frais payés pendant la phase de Challenge.',
    BECOME_PROP_TRADER_DESC_PHASE_ONE:
      'En réussissant les phases de challenge, les traders démontrent leur maîtrise du trading. En tant que Trader Prop, ils ont accès à un compte de trading financé, leur permettant de trader et de gagner des profits. De plus, les Traders Prop sont éligibles à un remboursement des frais payés pendant la phase de Challenge.',
    CHALLENGE: 'Challenge'
  },
  // Nous essayons d'activer l'application, veuillez patienter
  LOADINGSTR: "Nous essayons d'activer l'application. Veuillez patienter un moment.",
  ORIGIN_IFRAME: {
    PAY: 'paiement',
    DEPOSIT: 'dépôt',
    CANCEL: 'Annuler',
    CONFIRM_BTN: 'Confirmer',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        'Une fois que vous aurez réussi le défi et gagné des profits, vous pourrez recevoir 80% de vos profits de trading plus un remboursement complet de vos frais de défi.\nÊtes-vous sûr de vouloir renoncer à cette opportunité ?'
    }
  },
  CONTINUE_DIALOG: {
    TITLE: '80% de vos profits de trading',
    MESSAGE:
      'Une fois que vous aurez réussi le défi et gagné des profits, vous pourrez recevoir 80% de vos profits de trading plus un remboursement complet de vos frais de défi.',
    QUESTION: 'Êtes-vous sûr de vouloir renoncer à cette opportunité ?',
    CONTINUE: 'Continuer',
    LEAVE: 'Quitter'
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: 'Langue modifiée avec succès',
      UPDATE_SUCCESSFUL: 'Mise à jour réussie !'
    },
    LOADING: {
      CHANGING_LANGUAGE: 'Changement de langue...',
      UPDATING: 'Mise à jour...'
    },
    UPDATE: {
      TITLE: 'Mise à jour disponible',
      MESSAGE: 'Une nouvelle version est disponible. Souhaitez-vous mettre à jour maintenant ?',
      UPDATE_NOW: 'Mettre à jour maintenant',
      LATER: 'Plus tard',
      LATER_HINT: "Vous pouvez redémarrer l'application pour mettre à jour à tout moment"
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Prop Trader',
    RATING: '4.8',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '100 000+ Traders',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: 'Objectifs de profit'
    },
    SUCCESS_RATE: {
      VALUE: '80%',
      LABEL: 'Taux de réussite élevé'
    },
    SIMULATED_FUNDS: {
      PREFIX: "jusqu'à",
      VALUE: '200 000 $',
      LABEL: 'Fonds simulés'
    },
    EASY_ACCESS: {
      VALUE_LINE1: 'Accès',
      VALUE_LINE2: 'Facile',
      LABEL_LINE1: 'À partir de',
      LABEL_LINE2: '19,80 $ seulement'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: 'Étape 01',
      STEP_02: 'Étape 02',
      STEP_03: 'Étape 03'
    },
    PHASES: {
      CHALLENGE: 'Phase de défi',
      EVALUATION: "Phase d'évaluation",
      BECOME_TRADER: 'Devenir un Prop Trader'
    },
    VALUES: {
      FREE: 'Gratuit',
      REFUNDABLE: 'Remboursable',
      UNLIMITED: 'Illimité',
      NOT_APPLICABLE: '-',
      BI_WEEKLY: 'Tous les deux semaines {percent}'
    },
    TITLES: {
      FEES: 'Frais',
      PROFIT_TARGET: 'Objectif de profit',
      MAX_DAILY_LOSS: 'Perte quotidienne max',
      MAX_TOTAL_LOSS: 'Perte totale max',
      MIN_TRADING_DAYS: 'Jours de trading min',
      TRADING_PERIOD: 'Période totale de trading',
      MAXIMUM_DAILY_LOSS: 'Perte quotidienne maximale',
      MAXIMUM_TOTAL_LOSS: 'Perte totale maximale',
      MINIMUM_TRADING_DAYS: 'Jours de trading minimum',
      CONSISTENCY_REWARDS: 'Récompenses de cohérence',
      REWARD_CYCLES: 'Cycles de récompense'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: 'Un acheté, un offert'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: 'Nouveaux utilisateurs uniquement !',
      LUCKY_TITLE: 'Quelle chance !',
      DESC: 'Le compte financé de 1 000 $ est maintenant disponible pour seulement',
      CURRENT_PRICE: '2,99 $',
      ORIGINAL_PRICE: '28,00 $',
      BUTTON: 'Défier maintenant',
      NOTE: 'Limité à une seule utilisation',
      FREE: 'Gratuit'
    },
    FIRST2000: {
      DESC: 'Le Défi de 2 000 $ est maintenant disponible pour seulement 19,8 $',
      NOTE: 'Seul le premier achat du Défi V Prop Trader de 2 000 $ est éligible',
      BUTTON: 'Commencer maintenant'
    },
    FREE_TRIAL: {
      TITLE: "Profitez de votre compte d'essai gratuit",
      SUBTITLE: 'recevez un coupon de',
      DISCOUNT: '20% de réduction',
      COUPON_OFF: 'de réduction',
      BUTTON: 'Commencer maintenant'
    },
    BUY_ONE_GET_ONE: {
      TITLE: 'Un acheté, un offert',
      SUBTITLE_1: 'Défi Prop gratuit de',
      SUBTITLE_UP_TO: "jusqu'à",
      SUBTITLE_2: 'à gagner',
      AMOUNT: '10 000 $',
      BUTTON: 'Commencer maintenant'
    },
    FREE_1000: {
      BUTTON: 'Défier maintenant'
    },
    RETRY_20_OFF: {
      TITLE: 'Bonjour !',
      SUBTITLE_1: 'Ne vous découragez pas !',
      SUBTITLE_2: 'Nous vous offrons un',
      DISCOUNT: 'coupon de réduction de 20%',
      SUBTITLE_3: 'coupon',
      SUBTITLE_4: 'pour réessayer',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: 'de réduction',
      COUPON_TIP:
        '*Cette période de validité est de 7 jours. Applicable uniquement aux produits de 500 $ et plus.',
      BUTTON: 'Utiliser maintenant'
    },
    WIN_20_OFF: {
      TITLE: 'Félicitations !',
      SUBTITLE: 'Vous avez gagné un coupon de réduction de 20%',
      COUPON_NUMBER: '20%',
      COUPON_OFF: 'de réduction',
      BUTTON: 'Utiliser maintenant'
    },
    FREE_CHALLENGE: {
      TITLE: 'Félicitations !',
      BUTTON: 'Commencer maintenant'
    },
    PROMOTIONS_OFF: {
      TITLE: 'PLUS GRANDE VENTE',
      PERCENT: '50%',
      OFF: 'de réduction',
      UP_TO: "JUSQU'À",
      DESC: 'Seulement 100 places disponibles',
      BUTTON: 'Obtenez-le maintenant',
      NOTE: 'VENTE sur tous les défis'
    },
    COMBINED_COUPON: {
      TITLE: "Jusqu\'à 50% de réduction",
      NEW_USER_TAG: 'Nouveaux utilisateurs uniquement',
      OFF: 'RÉDUCTION',
      ACCOUNT_SIZE: 'Taille du compte',
      USE_BTN: 'Utiliser',
      RECEIVE_BTN: 'Recevoir le coupon'
    },
    PAY_LATER_ACCOUNT_GIVE: {
      TITLE: 'Vous avez été sélectionné !',
      DESC: "Félicitations ! Vous avez gagné une chance d'obtenir un [[highlight]]compte de défi {accountSize} gratuit[[/highlight]]. Offre à durée limitée ! Payez seulement après un défi réussi.",
      BUTTON: 'Réclamer maintenant'
    },
    PAY_LATER_ACCOUNT_PAY: {
      DESC: "Votre première étape dans le compte de défi {accountSize} a été un succès ! [[highlight]]Plus qu'une étape pour gagner vos récompenses.[[/highlight]] Payez maintenant pour continuer le défi !",
      BUTTON: 'Payer maintenant'
    },
    HOME_POPUPS_DIALOG: {
      PROMOTIONS_TITLE: 'Promotions passionnantes en cours',
      PROMOTIONS_SUBTITLE:
        'Nous vous attendions ! Découvrez toutes les promotions exclusives actuellement en cours ci-dessous - ne manquez pas cette occasion, rejoignez-nous maintenant !',
      GET_IT: 'Obtenez-le !',
      FIRST_1000: {
        TITLE: 'Commencez à trader pour seulement 6,99 $',
        DESC: "Offre à durée limitée ! Obtenez votre compte de défi financé dès aujourd'hui !"
      },
      FIRST_2000: {
        TITLE: '19,8 $ = 2 000 $',
        DESC: 'Le compte financé de 2 000 $ est maintenant disponible pour seulement 19,8 $'
      },
      PAY_LATER_ACCOUNT_GIVE: {
        TITLE: "Réussissez d'abord, payez après !",
        DESC_SIMPLE:
          'Obtenez un compte de défi gratuit de 2 000 $ - Payez seulement si vous réussissez !'
      },
      PAY_LATER_ACCOUNT_PAY: {
        TITLE: 'Étape 1 terminée !',
        DESC_SIMPLE:
          "Payez maintenant pour débloquer l'étape 2 et continuer votre défi de ${accountSize}"
      },
      FREE_FUNDED_ACCOUNT: {
        TITLE: 'Compte financé gratuit ici !',
        DESC: '3 fois par jour, premier arrivé, premier servi'
      },
      COMBINED_COUPON: {
        TITLE: "Jusqu\'à 50% de réduction",
        DESC: 'Les nouveaux utilisateurs obtiennent 3 bons exclusifs : 50%, 40% et 30% de réduction !'
      }
    },
    RETENTION_DIALOG: {
      TITLE: 'Pas satisfait des promotions actuelles ?',
      SUBTITLE: "Pas de soucis, découvrez d'autres activités en cours !",
      LEAVE: 'Quitter'
    }
  },
  HOME_POPUPS_DIALOG: {
    FIRST_1000: {
      SUBTITLE: 'Défi pour Tous',
      TITLE: 'GRATIS ${amount}',
      DESC: "Offre Limitée ! Obtenez votre compte de défi financé aujourd'hui !",
      BUTTON: 'Défi Gratuit'
    }
  },
  TOP_TICKER_BAR: {
    GET_IT: 'Obtenir maintenant'
  },
  // TabBar相关文本
  TABBAR: {
    NAVIGATION: 'Navigation',
    HOME: 'Accueil',
    ACCOUNT: 'Compte',
    CHAT: 'Chat',
    FAQ: 'FAQ',
    PROMOTIONS: 'Promotions'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: 'En cours de traitement',
      DESCRIPTION:
        "Le paiement est en cours de traitement, le temps d'attente estimé est de [[highlight]]{count}s[[/highlight]]",
      TIP: "Vous pouvez également consulter l'état du paiement sur la page de commande.",
      PROCEED_BTN: 'Procéder maintenant'
    },
    COMPLETED: {
      STATUS: 'Paiement terminé',
      DESCRIPTION: `Félicitations ! Le paiement a réussi. Vous serez automatiquement redirigé dans [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Procéder maintenant'
    },
    FAILED: {
      STATUS: 'Échec du paiement',
      DESCRIPTION: `Malheureusement, votre paiement a échoué. Veuillez réessayer. Vous serez automatiquement redirigé dans [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Procéder maintenant'
    }
  },
  PAYOUT_DETAIL: {
    TITLE: 'Détails',
    LOGIN: 'Identifiant',
    TYPE: 'Type',
    AMOUNT: 'Montant',
    STATE: 'État',
    CREATE_TIME: 'Date de création',
    action: 'Action'
  },
  REGISTER: {
    INFO: "Obtenez une grande réduction, jusqu'à 50%",
    COUNTRY_ANOTHER: 'Sélectionner un autre pays'
  },
  GUIDE: {
    STEP01_TITLE: 'Nous faisons confiance à V Prop Trader'
  },
  FREE_ACCOUNT: {
    TITLE: 'COMPTE GRATUIT',
    ACCOUNT: 'COMPTE',
    TWO_STEP: '2 étapes',
    VALID_DAYS: '30 jours valides',
    UP_TO: 'Max 50$ retirable',
    ONE_WITHDRAWAL: 'Un seul retrait',
    END_UP: 'Fin',
    COUNTDOWN: 'Compte à rebours',
    GET_NOW: 'Obtenir maintenant',
    REMAINING: 'Restant',
    RADEEM_NOW: 'Utiliser maintenant',
    ACCOUNT_LABEL: 'Compte',
    NO_NEED_WAIT: "Pas besoin d'attendre",
    NO_WAIT_NOTE: "Pas besoin d'attendre le boost d'un ami",
    INVITE_FRIENDS: 'Inviter des amis',
    FRIENDS_SUPPORT_LIST: 'Liste de soutien des amis',
    TIMEZONE: 'Heure de Dubaï (GMT+4)',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Obtient un [[account-balance]]${balance}[[/account-balance]] Compte financé [[create-time]]{date}[[/create-time]]',
    RECEIVED: 'Terminé',
    NOT_STARTED: 'Non commencé',
    CLOSED: 'Fermé',
    SOLD_OUT: 'Rupture de stock',
    ONGOING: 'En cours',
    COMING: 'À venir',
    INVITE_TEXT: 'Je reçois un compte financé gratuit maintenant, venez le recevoir ensemble !',
    SCAN_QR_CODE: '1. Scannez le code QR',
    DOWNLOAD_AND_GET: '2. Téléchargez et obtenez le compte financé gratuit',
    SAVE_THIS_PICTURE: 'Enregistrer cette image',
    FREE_ACCOUNT_RECEIVED: 'Compte gratuit reçu',
    RESULT_DIALOG: {
      CONGRATULATIONS: 'Félicitations',
      PROMOT: 'Promotion',
      SORRY: 'Désolé',
      FAILED: 'Échec',

      SUCCESS_DESCRIPTION:
        "Vous avez reçu un compte gratuit ! Vérifiez maintenant !\n[[tip]]* Vous devez vérifier les informations du compte dans les 7 jours, sinon l'opportunité de défi expirera.[[/tip]]",
      ALREADY_EXIST_DESCRIPTION:
        "Vous avez déjà un compte gratuit, utilisez-le d'abord puis obtenez-en un nouveau",
      SOLD_OUT_DESCRIPTION:
        "Le compte gratuit est en rupture de stock. Vous pouvez obtenir un compte instantanément avec l'aide d'amis !",
      FAIL_DESCRIPTION: "Échec de l'obtention du compte gratuit. Veuillez réessayer plus tard.",

      CHECK_IT_NOW: 'Vérifier maintenant',
      CHALLENGE_NOW: 'Défier maintenant',
      INVITE_FRIEND: 'Inviter un ami',
      LATER: 'Plus tard'
    },
    INVITE_USER_STATE: {
      WAITING_FOR_KYC: 'En attente de KYC',
      SUPPORT_SUCCESSFULLY: 'Soutien réussi'
    },
    FREE_ACCOUNT_QUIZ: {
      VALID_DURATION: '1. Quelle est la durée de validité du compte gratuit ?',
      MAX_WITHDRAWALS: '2. Combien de fois pouvez-vous retirer de ce compte gratuit ?',
      MAX_PAYOUT: '3. Quel est le profit maximum que vous pouvez retirer du compte gratuit ?',
      DAYS: '{number} jours',
      TIMES: '{number} fois',
      ERROR_MESSAGE: 'Réponse incorrecte',
      VIEW_MT5_INFO: 'Vérifier les informations de connexion MT5'
    }
  },
  PAY_LATER: {
    TITLE: "Défier d'abord, payer plus tard",
    ACCOUNT: 'Compte',
    TWO_STEP: 'Défi en 2 étapes',
    VALID_DAYS: '30 jours valides',
    CLAIM_FOR_FREE: 'Réclamer gratuitement',
    COMPLETE_STEP: 'Complétez la première étape, puis payez pour continuer',
    COMPLETE_STEP_TIP:
      "Après l'achat, complétez simplement l'étape 2 du défi pour gagner les récompenses de votre compte de défi {accountSize}.",
    TIMEZONE: 'Heure de Dubaï (GMT+4)',
    CLAIM_TIME: 'Heure de réclamation',
    CLAIM_NOW: 'Réclamer maintenant',
    CLAIM: 'Réclamer',
    NOT_STARTED: 'Non commencé',
    CLOSED: 'Fermé',
    COMING_SOON: 'Bientôt disponible',
    RECEIVED: 'Terminé',
    LIMITED_ACCOUNTS: 'Comptes limités restants, réclamez maintenant !',
    EVENT_NOT_STARTED_YET:
      "L'événement n'a pas encore commencé et n'est temporairement pas disponible pour la réclamation.",
    EVENT_EXISTS:
      'Vous avez déjà réclamé le compte de défi {accountSize} "défier d\'abord, payer plus tard" et ne pouvez pas le réclamer à nouveau.',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Obtient un [[account-balance]]{balance}[[/account-balance]] Compte financé',
    RESULT_DIALOG: {
      SUCCESS_DESCRIPTION:
        "Vous avez reçu un compte gratuit ! Vérifiez maintenant !\n[[tip]]* Vous devez vérifier les informations du compte dans les 7 jours, sinon l'opportunité de défi expirera.[[/tip]]",
      FAIL_DESCRIPTION: 'Échec de la réclamation du compte. Veuillez réessayer plus tard.',
      EXISTS_DESCRIPTION:
        'Vous avez déjà [[highlight]]un compte de défi {accountSize}[[/highlight]] avec la promotion "défier d\'abord, payer plus tard". Veuillez compléter le défi avant d\'en réclamer un autre.',
      SOLD_OUT_DESCRIPTION: 'Tous les comptes ont été réclamés. Veuillez vérifier plus tard.',
      TRY_AGAIN: 'Réessayer',
      CLOSE: 'Fermer',
      CONGRATULATIONS: 'Félicitations',
      SORRY: 'Désolé',
      FAILED: 'Échec',
      CHECK_IT_NOW: 'Vérifier maintenant',
      CHALLENGE_NOW: 'Défier maintenant',
      LATER: 'Plus tard'
    },
    PAY_LATER_CONTINUE_DIALOG: {
      TITLE: 'Êtes-vous sûr de vouloir abandonner ?',
      DESCRIPTION:
        "Vous avez déjà complété la première étape du défi. Après l'achat, vous n'avez besoin que d'une étape supplémentaire pour gagner les récompenses de votre [[highlight]]compte de défi {amount} et recevoir un remboursement de 100%[[/highlight]].",
      CONTINUE: 'Continuer',
      LEAVE: 'Quitter'
    },
    PAY_NOW_DIALOG: {
      TITLE: 'Félicitations',
      DESCRIPTION:
        "Félicitations pour avoir complété la première étape du défi ! Complétez une étape supplémentaire pour gagner les récompenses de votre [[highlight]]compte de défi {amount} et recevoir un remboursement de 100%[[/highlight]].\nDépêchez-vous d'acheter le compte pour continuer le défi !",
      BUY_NOW: 'Acheter maintenant'
    }
  },
  // 证书相关文本
  CERTIFICATE: {
    DIALOG: {
      SAVE_THIS_PICTURE: 'Enregistrer cette image',
      PASSED: 'RÉUSSI',
      VERIFICATION: 'VÉRIFICATION',
      CEO: 'PDG',
      PHASE: {
        STEP1: {
          PRESENTED_TO: 'Fièrement présenté à :',
          DESCRIPTION: 'a réussi et réussi le Défi de Trading Prop V Prop Trader Phase',
          RECOGNITION:
            "En reconnaissance des performances exceptionnelles, de la discipline et de la compétence en trading démontrées pendant le défi, {userName} a obtenu l'opportunité de passer à la Phase d'Évaluation du Trading Prop de V Prop Trader.",
          WELCOME:
            'Nous vous souhaitons la bienvenue dans la Communauté des Traders Prop de V Prop Trader et nous nous réjouissons de votre succès continu.'
        },
        STEP2: {
          PRESENTED_TO: 'Fièrement présenté à :',
          DESCRIPTION: "a réussi et réussi la Phase d'Évaluation de Trading Prop V Prop Trader",
          RECOGNITION:
            "En reconnaissance des performances exceptionnelles, de la discipline et de la compétence en trading démontrées pendant le défi, {userName} a obtenu l'opportunité de trader avec le capital financé de V Prop Trader en tant que Trader Prop Vérifié.",
          WELCOME:
            'Nous vous souhaitons la bienvenue dans la Communauté des Traders Prop de V Prop Trader et nous nous réjouissons de votre succès continu.'
        }
      },
      LABELS: {
        ACCOUNT_AMOUNT: 'Montant du compte attribué',
        DATE: 'Date de réalisation'
      }
    },
    // 新增证书页面使用的文本
    STEP1: {
      DESCRIPTION:
        'a réussi et réussi la [[highlight]]Phase de Défi de Trading Prop V Prop Trader[[/highlight]]',
      RECOGNITION:
        "En reconnaissance des performances exceptionnelles, de la discipline et de la compétence en trading démontrées pendant le défi, {userName} a obtenu l'opportunité de passer à la Phase d'Évaluation du Trading Prop de V Prop Trader.",
      WELCOME:
        'Nous vous souhaitons la bienvenue dans la Communauté des Traders Prop de V Prop Trader et nous nous réjouissons de votre succès continu.'
    },
    STEP2: {
      DESCRIPTION:
        "a réussi et réussi la [[highlight]]Phase d'Évaluation de Trading Prop V Prop Trader[[/highlight]]",
      RECOGNITION:
        "En reconnaissance des performances exceptionnelles, de la discipline et de la compétence en trading démontrées pendant le défi, {userName} a obtenu l'opportunité de trader avec le capital financé de V Prop Trader en tant que Trader Prop Vérifié.",
      WELCOME:
        'Nous vous souhaitons la bienvenue dans la Communauté des Traders Prop de V Prop Trader et nous nous réjouissons de votre succès continu.'
    },
    LABELS: {
      ACCOUNT_AMOUNT: 'Montant du compte attribué',
      DATE: 'Date de réalisation'
    },
    ERRORS: {
      NOT_AVAILABLE: "Vous n'avez pas encore obtenu ce certificat",
      LOGIN_REQUIRED: 'Les informations de connexion sont requises',
      FETCH_FAILED: 'Échec de la récupération des données du certificat'
    }
  },
  // Affiliate翻译
  AFFILIATE: {
    TITLE: 'Affilié',
    PROMOT: {
      TITLE: 'Promotion',
      FINISH_KYC_FIRST: "Veuillez d'abord terminer votre KYC !",
      GO_TO_KYC: 'Aller au KYC',
      KYC_UNDER_REVIEW:
        "Vos informations KYC sont actuellement en cours d'examen. Veuillez patienter ou contacter le service client.",
      OK: 'OK',
      WITHDRAW_SUCCESSFULLY: 'Transfert réussi !\nAllez dans votre portefeuille pour retirer !',
      GO_TO_MY_WALLET: 'Aller à mon portefeuille'
    },
    COMMISSION_LEVEL: {
      PLATINUM: 'Platine',
      GOLD: 'Or',
      SILVER: 'Argent',
      BRONZE: 'Bronze'
    },
    UNAPPLIED: {
      TITLE: 'Affilié V Prop Trader',
      DESCRIPTION:
        'Gagnez des commissions en recommandant des amis sur notre plateforme de trading. Plus ils tradent, plus vous gagnez !',
      COMMISSION_STRUCTURE: 'Structure des commissions',
      EARN_UP_TO: "Gagnez jusqu'à 20% de commission pour chaque effort de parrainage !",
      COMMISSION: 'Commission',
      FIRST_PURCHASE: 'Premier achat',
      SECOND_PURCHASE: 'Deuxième achat',
      TEAM_BONUS: "Bonus de l'équipe",
      REQUIRED_REVENUE: 'Ventes requises',
      BECOME_AFFILIATE: 'Devenir affilié',
      VERIFY_FIRST: "Veuillez d'abord compléter la vérification pour devenir affilié",
      APPLY_SUCCESS: 'Demande réussie !'
    },
    APPLIED: {
      WITHDRAWABLE_COMMISSION: 'Commission retirable',
      WITHDRAW_TO_WALLET: 'Retirer vers le portefeuille',
      COMMISSION_LEVEL: 'Niveau de commission',
      INVITE: 'Inviter',
      REFERRAL_LINKS: 'Liens de parrainage',
      QR_CODE: 'Code QR',
      POSTER: 'Affiche',
      DATE: 'Date',
      START_DATE: 'Date de début',
      END_DATE: 'Date de fin',
      ACCOUNT: 'Compte',
      SEARCH: 'Rechercher',
      SALES_QUANTITY: 'Quantité de ventes',
      SALES_AMOUNT: 'Montant des ventes',
      INVITED_USERS: 'Utilisateurs invités',
      COMMISSION_DETAILS: 'Détails de la commission',
      DETAILS: 'Détails',
      BILL_PRODUCT: 'Produit de la facture',
      BILL_AMOUNT: 'Montant de la facture',
      COMMISSION_RATE: 'Taux de commission',
      COMMISSION: 'Commission',
      COMMISSION_WITHDRAWAL_HISTORY: 'Historique des retraits de commission',
      WITHDRAW_AMOUNT: 'Montant du retrait',
      STATUS: 'Statut',
      SELECT_DATE: 'Sélectionner une date',
      SEARCHING: 'Recherche en cours...',
      LINK_COPIED: 'Lien copié dans le presse-papiers',
      WITHDRAW_SUCCESS: 'Retrait réussi',
      STATUS_FAIL: 'Échec',
      STATUS_SUCCESS: 'Succès',
      STATUS_PAYING: 'En cours de paiement',
      STATUS_REVIEW: "En cours d'examen",
      YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH:
        'Vous avez atteint ce niveau de revenu ce mois-ci et serez promu au niveau {level} le mois prochain',
      LEVEL_DETAIL: 'Détail',
      COMMISSION_TYPE: 'Type de commission',
      COMMISSION_TYPE_DIRECT: 'Commission client direct',
      COMMISSION_TYPE_TEAM_BONUS: "Bonus d'équipe",
      COMMISSION_INFO_TOOLTIP: 'Nous vous donnerons une commission basée sur le montant des ventes'
    },
    TEAM_BONUS_INFO: {
      TITLE: "Bonus d'équipe",
      DESCRIPTION: `<b>Selon votre niveau, vous recevrez un pourcentage différent de bonus de gestion d'équipe.</b>
      <br/>
      <br/>
      La méthode de calcul du bonus de gestion d'équipe est la suivante :
      </br>
      <b>Commission mensuelle de votre sous-agent direct × Votre pourcentage de bonus de gestion d'équipe.</b>
      <br/>
      <br/>
      Par exemple, si votre niveau actuel est <b>Platine</b>, votre pourcentage de bonus de gestion d'équipe est de 50%. Si votre sous-agent gagne <b>1 000 $</b> en commissions de vente ce mois-ci, vous recevrez <b>1 000 $ × 50% = 500 $</b>.
      <br/>
      <br/>
      Ce bonus de gestion d'équipe est <b>réglé en temps réel</b>, ce qui signifie que chaque fois que votre sous-agent reçoit une commission de vente, vous recevrez <b>automatiquement</b> le bonus de gestion d'équipe correspondant.`
    },
    DIALOG: {
      POSTER_TITLE: 'Participez au Défi Prop Trader et gagnez plus de profits !',
      SCAN_QR_CODE: 'Scanner le code QR',
      DOWNLOAD_NOW: 'Télécharger maintenant !',
      DOWNLOAD: 'Télécharger',
      DOWNLOAD_SUCCESS: 'Téléchargement réussi'
    }
  },
  // 是否登录弹窗
  AUTH_LOGIN_DIALOG: {
    TIP: "<<b>🎉 Jusqu'à 50% DE RÉDUCTION - Spécial nouveaux utilisateurs !</b><br/>Créez un compte ou connectez-vous dès maintenant pour débloquer votre offre de bienvenue exclusive.",
    LOGIN_BTN: 'Se connecter',
    SIGN_IN_BTN: "S'inscrire"
  },
  RESET_ACCOUNT: {
    RESET: 'Réinitialiser le compte',
    RESET_DIALOG: {
      TITLE: 'Réinitialiser le compte',
      MESSAGE: {
        STEP_1:
          'Payez seulement {rate} du prix original pour réinitialiser votre défi et continuer.',
        STEP_2:
          "Payez seulement {resetAmount} pour réinitialiser votre défi et continuer directement à partir de l'étape 2."
      },
      PAY_TEXT: 'Payer {resetAmount}'
    }
  },

  PC_SEARCH: {
    WRITE_HRER: 'Écrivez ici'
  },
  TRADING: {
    BANNER: {
      TITLE: 'Plateformes de trading',
      DESC: 'Choisissez une plateforme de trading professionnelle adaptée à vos préférences'
    },
    MT5: {
      TITLE: 'Plateforme de trading MetaTrader 5 (MT5)',
      INFO: `Qu'est-ce que MetaTrader 5 (MT5) ? MetaTrader 5, communément appelé MT5, représente le summum de la technologie de trading développée par MetaQuotes, succédant au succès mondial de son prédécesseur, MetaTrader 4 (MT4) – conçu pour le trading de CFD, de forex et de contrats à terme.<br/><br/><br/> Conçue comme une plateforme multi-actifs, la force de MetaTrader 5 (MT5) réside dans ses fonctionnalités avancées. En tradant sur MT5 avec V Prop Trader, vous profitez de la dernière version de MT5 qui active tous les Expert Advisors (EA), le trading de signaux et, surtout, inclut la possibilité de couvrir vos positions (hedging).<br/><br/><br/> Commencez dès aujourd'hui à exploiter les outils avancés et les types d'ordres disponibles, ainsi que la capacité de couverture des positions sur la plateforme MT5 lorsque vous relevez un challenge avec V Prop Trader.`,
      DOWNLOAD: 'TÉLÉCHARGER',
      GET_IT_ON: 'OBTENIR',
      CARD_1: 'Réduisez vos coûts avec des spreads bas',
      CARD_2: 'Utilisez sans effort les Expert Advisors sur MT5',
      CARD_3: "Accédez aux guides d'aide pour le langage MQL5",
      CARD_4: 'Comptez sur une sauvegarde complète des données et la sécurité'
    },
    EMPOWER: {
      TITLE: 'Boostez votre trading avec MetaTrader 5 (MT5)',
      CARD1: {
        TITLE: 'Plateforme de trading nouvelle génération : MetaTrader 5 (MT5)',
        DESC: `MetaTrader 5 (MT5) combine la puissance d'une plateforme de trading multi-actifs moderne avec l'interface intuitive que les traders connaissent de MT4. Elle prend en charge une gamme complète de types d’ordres de trading, permettant un trading CFD flexible sur une large gamme de classes d’actifs.
<br/><br/>
Avec l’intégration de la plateforme MT5 par V Prop Trader, les traders bénéficient d’un accès instantané à la profondeur de marché, offrant un aperçu précieux de l’emplacement des gros ordres sur l’échelle des prix. Associé au système de comptabilité à double position de MT5, cet ensemble offre aux traders un contrôle précis de la gestion des risques et une efficacité d’exécution accrue.`
      },
      CARD2: {
        TITLE: 'Robots de trading & signaux FX sur MT5',
        DESC: `Grâce au service de signaux intégré de MT5, les traders de V Prop Trader peuvent copier automatiquement les transactions de professionnels présélectionnés — directement depuis le Marché MetaTrader. Chaque fournisseur de signaux est évalué pour ses performances et sa fiabilité, ce qui facilite la recherche de stratégies alignées sur vos objectifs de trading.
<br/><br/>
De plus, le Marché MetaTrader offre l’accès à plus de 2 000 robots de trading et indicateurs techniques, vous permettant d’améliorer votre expérience de trading avec des systèmes automatisés adaptés à votre stratégie.
<br/><br/>
Explorez, testez et implémentez des outils puissants — tout cela au sein de la plateforme MT5.`
      },
      CARD3: {
        TITLE: 'Une expérience de trading supérieure avec MetaTrader 5 (MT5)',
        DESC: `Trader sur MT5 avec votre compte V Prop Trader vous donne un avantage concurrentiel sur les marchés actuels. Profitez de vitesses d’exécution plus rapides, de spreads plus serrés et de capacités graphiques avancées qui vont au-delà de ce qu’offre MT4.
<br/><br/>
MT5 offre une plus grande flexibilité, permettant aux traders de surveiller plusieurs graphiques sur 21 unités de temps différentes — une amélioration majeure par rapport à la gamme limitée de MT4.
<br/><br/>
Avec son système d’alertes intégré, MT5 vous informe également en temps réel des événements clés du marché, sans avoir besoin de calendriers économiques externes. C’est une plateforme conçue pour les traders sérieux qui exigent rapidité, précision et contrôle.`
      },
      CARD4: {
        TITLE: 'Tradez à tout moment, n’importe où avec MT5',
        DESC: `Commencer sur MT5 avec V Prop Trader est rapide et fluide. Les nouveaux traders peuvent ouvrir un compte en quelques minutes, tandis que les utilisateurs existants de MT4 peuvent facilement passer à MT5 via le portail client.
<br/><br/>
Que vous utilisiez l’application mobile MT5 pour un accès 24/7 ou que vous tradiez directement depuis votre navigateur via MT5 WebTrader, vous profiterez de la liberté de trader de n’importe où — sans téléchargement nécessaire.
<br/><br/>
Tout ce dont vous avez besoin est une connexion Internet stable pour rester connecté aux marchés à tout moment, où que vous soyez.`
      }
    }
  },
  SYMBOL: {
    BANNER: {
      TITLE: 'Symboles',
      DESC: 'Vous pouvez comparer les spreads en temps réel et explorer les détails de chaque symbole'
    },
    SYMBOLS: {
      TITLE: 'Symboles',
      FOREX: 'Forex',
      INDICES: 'Indices',
      CRYPTO: 'Crypto',
      COMMODITIES: 'Matières premières',
      CUSTOM: 'Personnalisé',
      SYMBOL: 'Symbole',
      bidPrice: 'Prix acheteur',
      askPrice: 'Prix vendeur',
      spread: 'Spread',
      commission: 'Commission'
    },
    TRADING: {
      TITLE: 'SPÉCIFICATIONS DES SYMBOLES & HORAIRES DE TRADING',
      DESC: `<b>Remarque</b> : Les horaires de trading du week-end sur les <b>cryptomonnaies</b> peuvent varier selon la plateforme en raison des maintenances programmées. Veuillez vérifier les horaires de trading du symbole sur la plateforme que vous utilisez et consulter notre site <b>Mises à jour de trading</b> pour les derniers horaires de maintenance, interruptions programmées et autres informations liées au trading. Notez que le compte à rebours de fermeture du marché standard dans le tableau ci-dessous ne prend pas en compte les éventuelles modifications d’horaires, maintenances ou autres changements affichés sur le site <b>Mises à jour de trading</b>.`,
      SEARCH_PLACEHOLDER: 'Tapez le symbole à rechercher (ex : EUR/USD)',
      OPEN: 'Ouverture',
      CLOSE: 'Clôture',
      Information: 'Informations',
      Trading_Hours: 'Horaires de trading',
      CONTRACT_SIZE: 'TAILLE DU CONTRAT',
      MARGIN_PERCENT: 'POURCENTAGE DE MARGE',
      LEVERAGE_NORMAL: 'EFFET DE LEVIER NORMAL',
      LEVERAGE_SWING: 'EFFET DE LEVIER SWING',
      COMMISSION: 'COMMISSION',
      COMMISSION_TYPE: 'TYPE DE COMMISSION',
      LIST_DESC: '* ou équivalent dans votre devise de trading',
      MONDAY: 'LUNDI',
      TUESDAY: 'MARDI',
      WEDNESDAY: 'MERCREDI',
      THURSDAY: 'JEUDI',
      FRIDAY: 'VENDREDI',
      SATURDAY: 'SAMEDI',
      SUNDAY: 'DIMANCHE'
    }
  },
  ECONOMIC_CALENDAR: {
    economicCalendar: 'Calendrier économique',
    DESC: 'Saisissez les informations financières en temps réel pour assurer la sécurité de vos transactions',
    DAY: 'Jour',
    IMPACT: 'Impact',
    RESTRICTIONS: 'Restrictions',
    TIME_ZONE: 'Fuseau horaire',
    SOURCE: 'Source : forexfactory.com'
  },
  DOWNLOAD: {
    TITLE: 'Télécharger',
    TABS: {
      V_PROP_TRADER_APP: 'Application V Prop Trader',
      MT5: 'MT5',
      FORTEX: 'Fortex'
    },
    DESCRIPTIONS: {
      MT5: "MetaTrader 5 (MT5) est un successeur avancé de MT4. Bien que MT5 ait eu du mal à être adopté par le grand public, il a gagné en popularité parmi les traders algorithmiques. Ce qui est incroyable avec cette plateforme, c'est la capacité d'afficher la profondeur du marché, qui peut être cruciale pour certaines stratégies de trading, 6 types d'ordres en attente, et un testeur multi-threading.",
      FORTEX:
        "La solution de trading ECN multi-actifs la plus complète et la plus puissante de la planète. De l'agrégation des pools de liquidité mondiaux à l'application utilisateur et au moteur de trading algorithmique — via le cloud à la vitesse de la lumière. Tradez avec notre force."
    },
    BUTTONS: {
      ANDROID: 'Android',
      IOS: 'iOS',
      WEB_TRADING: 'Trading Web'
    },
    VPROP: {
      DOWNLOAD_THE_APP: "Télécharger l'application",
      RUN_MORE_STABLY: 'Fonctionne plus stablement',
      DOWNLOAD: 'Télécharger',
      OPERATION_TIPS: "Conseils d'utilisation",
      FAQ_TITLE: 'FAQ'
    }
  }
}

// 枚举文本映射
export const ENUMS = {
  ACCOUNT_TYPE: {
    DIGITAL_CURRENCY: 'Monnaie numérique',
    BANK_CARD: 'Carte bancaire',
    PERFECT_MONEY: 'PerfectMoney'
  },
  BANK_STATE: {
    ENABLED: 'Activé',
    DISABLED: 'Désactivé'
  },
  CARD_TYPE: {
    ID_CARD: "Carte d'identité",
    PASSPORT: 'Passeport'
  },
  GENDER: {
    MALE: 'Homme',
    FEMALE: 'Femme'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: 'Informations de base en attente',
    PENDING_KYC: 'KYC en attente',
    REVIEWING: "En cours d'examen",
    COMPLETED: 'Terminé'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: 'En cours',
    FAILED: 'Échoué',
    CANCELED: 'Annulé'
  },
  WITHDRAW_TYPE: {
    REWARD: 'Récompense',
    COMMISSION: 'Commission'
  },
  TRADING_JOURNAL_SORT: {
    OPEN_TIME_ASC: "Heure d'ouverture ↑",
    OPEN_TIME_DESC: "Heure d'ouverture ↓",
    ORDER_TYPE_ASC: "Type d'ordre ↑",
    ORDER_TYPE_DESC: "Type d'ordre ↓",
    VOLUME_ASC: 'Volume ↑',
    VOLUME_DESC: 'Volume ↓',
    CLOSE_TIME_ASC: 'Heure de fermeture ↑',
    CLOSE_TIME_DESC: 'Heure de fermeture ↓',
    PROFIT_ASC: 'Profit ↑',
    PROFIT_DESC: 'Profit ↓',
    DURATION_ASC: 'Durée ↑',
    DURATION_DESC: 'Durée ↓'
  }
}

export const PC_MENU = {
  HOME: 'Accueil',
  FAQ: 'FAQ',
  TRADING: 'Trading',
  ABOUT_US: 'À propos de nous',
  AFFILIATE: 'Affiliation',
  ACCOUNT: 'Aperçu des comptes',
  PAY_OUT: 'Paiement',
  BILLING: 'Facturation',
  LEADERBOARD: 'Classement',
  PLATFORMS: 'Plateformes de trading',
  COUPON: 'Mes coupons',
  INFO: 'Information',
  SUPPORT: 'Support',
  CONTACT_US: 'Contactez-nous',
  MY_TICKETS: 'Mes tickets',
  FUND: 'Fund',
  FUND_DEPOSIT: 'Deposit Funds',
  FUND_WITHDRAW: 'Withdraw Funds',
  FUND_TRANSACTION: 'Transaction Statement'
}

export const PC_TEXT = {
  MENU: {
    ...PC_MENU
  },
  HOME: {
    BANNER: {
      TITLE: 'Là où les traders deviennent professionnels',
      BTN: 'Rejoignez-nous maintenant'
    },
    ACCOUNT_SIZE: {
      TITLE: 'Sélectionnez la taille de compte souhaitée pour commencer le challenge !',
      DESCRIPTION:
        'Une fois que vous atteignez les objectifs de trading, vous débloquez un compte financé et commencez à gagner votre part des profits.'
    },
    GLOBAL_EARNINGS: {
      TITLE: 'Rejoignez une communauté mondiale de traders qui gagnent avec V Prop Trader'
    }
  },
  FOOTER: {
    HEADER1: 'La Victoire Commence Ici!',
    HEADER2: 'V Prop Trader',
    HEADER_BTN1: 'Commencer le challenge',
    HEADER_BTN2: 'Essai gratuit',
    BAR: {
      INFO: "L'équipe multilingue mondiale de V Prop Trader est à votre disposition pour vous aider et vous offrir une expérience de trading inégalée",
      COMPANY: 'Nom de la société',
      COMPANY_NAME: 'VPROP TECHNOLOGY PTE. LTD',
      CONTACT_US: 'Contactez-nous',
      REGISTERED_ADDRESS: 'Adresse enregistrée',
      ABOUT_US: 'À propos de nous',
      HOW: 'Comment fonctionne V Prop Trader',
      AFFILIATE: 'Programme d’affiliation',
      HREF: 'V Prop Trader.COM',
      PAYMENT: 'Paiement',
      SOCIAL: 'Réseaux sociaux'
    }
  },
  PROP_TRADER: {
    HOME: {
      BANNER: {
        li1: "Jusqu'à<",
        'li1-1': 'Fonds simulés',
        li2: 'À partir de seulement',
        'li2-1': 'Remboursable lors du premier paiement',
        li3: 'Atteignable',
        'li3-1': 'Objectifs de profit',
        li4: 'Bi-hebdomadaire',
        'li4-1': 'Cycle de paiement'
      },
      WORK: {
        TITLE: 'Comment fonctionne le <span style="color:#3B76EC">Challenge V Prop Trader</span>',
        DESC: 'Réussissez la phase de challenge et la phase d’évaluation pour devenir un funded Trader.',
        INSTANT: 'Instantané',
        STEP1: '1 étape',
        STEP2: '2 étapes',
        BECOME_PROP_TRADER: {
          TITLE: 'Devenez Prop Trader',
          ELITE_CONTENT_0: `En choisissant le compte instantané, les traders peuvent ignorer entièrement le processus d'évaluation et accéder immédiatement à un compte de trading financé. Ce modèle accéléré est conçu pour les traders confiants et expérimentés, prêts à performer dans des conditions de marché réelles dès le premier jour. En tant que V Prop Traders, ils peuvent trader du capital réel et gagner une part des profits sans passer par les phases de challenge.`,
          ELITE_CONTENT_1: `En réussissant les phases de challenge, les traders démontrent leur maîtrise du trading. En tant que V Prop Trader, ils obtiennent l'accès à un compte financé, leur permettant de trader et de gagner des profits. De plus, les Prop Traders sont éligibles au remboursement des frais payés lors de la phase de challenge.`,
          ELITE_CONTENT_2: `En réussissant les deux phases, les traders démontrent leur maîtrise du trading. En tant que V Prop Trader, ils obtiennent l'accès à un compte financé, leur permettant de trader et de gagner des profits. De plus, les Prop Traders sont éligibles au remboursement des frais payés lors de la phase de challenge.`,
          ELITE_LI_1: 'Aucun objectif de profit',
          ELITE_LI_2: 'Limite de perte de 10%',
          ELITE_LI_3: 'Obtenez un remboursement.',
          INSTANT_ELITE_LI_1: 'Cohérence sur les récompenses : 15%',
          INSTANT_ELITE_LI_2: 'Limite de perte de 5%',
          INSTANT_ELITE_LI_3: 'Cycles de récompense : bi-hebdomadaire 95%',
          INSTANT_ELITE_LI_4: 'Jours de trading minimum : 7 jours'
        },
        EVALUATION: {
          TITLE: 'Évaluation de vos compétences de trading',
          CHALLENGE_PHASE: 'Phase de challenge',
          CHALLENGE_PHASE_CONTENT:
            'Le Challenge V Prop Trader est conçu pour éduquer les traders et les aider à maîtriser des habitudes de trading efficaces. Les participants démontrent leurs compétences en respectant nos objectifs de trading, basés sur des principes essentiels de gestion des risques. Après avoir réussi le Challenge V Prop Trader, les traders passent à la phase d’évaluation.',
          CHALLENGE_PHASE_LI_1: 'Objectif de profit 10%',
          CHALLENGE_PHASE_LI_2: 'Limites de perte 10%',
          CHALLENGE_PHASE_LI_3: 'Aucune limite de temps',
          EVALUATION_PHASE: 'Phase d’évaluation',
          EVALUATION_PHASE_CONTENT:
            "La phase d'évaluation confirme les compétences démontrées par les traders lors du Challenge V Prop Trader. Dans cette phase, les objectifs de trading sont simplifiés, avec l'objectif de profit réduit de moitié, tandis que les règles de perte maximale restent inchangées. Après réussite, les traders sont reconnus comme V Prop Traders.",
          EVALUATION_PHASE_LI_1: 'Objectif de profit 5%',
          EVALUATION_PHASE_LI_2: 'Limites de perte 10%',
          EVALUATION_PHASE_LI_3: 'Aucune limite de temps'
        },
        CLIMBER_TAB: 'Grimpeur',
        CLIMBER: {
          CARD_01_TITLE: 'Échauffement',
          CARD_01_CONTENT:
            "La phase d'échauffement est conçue pour aider les traders à développer constance et discipline avant de passer à des enjeux plus élevés. Les participants s'entraînent dans des paramètres de risque définis pour démontrer leur préparation.",
          CARD_01_LI_1: 'Pas de limite de temps',
          CARD_01_LI_2: 'Objectif de profit : 5%',
          CARD_01_LI_3: 'Perte maximale : 20%',
          CARD_01_LI_4: 'Jours de trading minimum : 2',
          CARD_02_TITLE: 'Progression',
          CARD_02_CONTENT:
            'La phase de progression met les traders au défi de maintenir leurs performances dans des conditions réalistes. Le succès prouve leur capacité à gérer le capital de manière responsable. Gardez la discipline pour progresser.',
          CARD_02_LI_1: 'Pas de limite de temps',
          CARD_02_LI_2: 'Objectif de profit : 5%',
          CARD_02_LI_3: 'Perte maximale : 10%',
          CARD_02_LI_4: 'Jours de trading minimum : 4',
          CARD_03_TITLE: 'Compte Financé',
          CARD_03_CONTENT:
            'Les traders ayant complété les deux phases reçoivent un compte financé et sont officiellement reconnus comme V Prop Traders. Ils peuvent commencer à gagner des parts de profit et sont éligibles au remboursement des frais lors du premier retrait.',
          CARD_03_LI_1: "Pas d'objectif de profit",
          CARD_03_LI_2: 'Perte maximale : 6%',
          CARD_03_LI_3: 'Remboursement au premier retrait'
        },
        FUNDED_ACCOUNT: 'Compte Financé',
        NEW_CARD: {
          CARD_01_STEP_01_TITLE: 'Évaluation',
          CARD_01_STEP_01_CONTENT:
            'Le Compte à 1 Étape de V Prop Trader est conçu pour développer les traders en inculquant des habitudes de trading disciplinées et efficaces. Les participants démontrent leurs compétences en atteignant nos Objectifs de Trading, basés sur des principes clés de gestion des risques. Après réussite, les traders accèdent à un Compte Financé.',
          CARD_01_STEP_02_TITLE: 'Défi',
          CARD_01_STEP_02_CONTENT:
            "La première étape du Défi à 2 Étapes de V Prop Trader est conçue pour évaluer votre discipline et constance en trading. Les traders doivent atteindre des objectifs spécifiques de profit et de risque tout en suivant nos Objectifs de Trading, qui mettent l'accent sur une saine gestion des risques.\nLa réussite de cette étape permet d'accéder à la Phase d'Évaluation.",
          CARD_02_STEP_02_TITLE: 'Évaluation',
          CARD_02_STEP_02_CONTENT:
            "À l'Étape d'Évaluation, les traders doivent prouver qu'ils peuvent maintenir leurs performances et respecter les mêmes paramètres de risque dans des conditions réalistes. Cette étape renforce la constance et la discipline avant d'accéder à un compte financé.",
          CARD_03_CONTENT_0:
            "En choisissant le Compte Instantané, les traders peuvent complètement éviter le processus d'évaluation et obtenir un accès immédiat à un compte de trading financé. Ce modèle accéléré est conçu pour les traders confiants et expérimentés prêts à performer dans des conditions de marché réelles dès le premier jour. En tant que Trader Financé, ils peuvent trader avec un capital réel et gagner des parts de bénéfices sans compléter de phases de défi.",
          CARD_03_CONTENT_1:
            "En réussissant l'étape d'évaluation, les traders démontrent leur compétence en trading. En tant que Traders Certifiés V Prop, ils obtiennent un compte financé, leur permettant de trader et de gagner des profits réels. De plus, ils deviennent éligibles au remboursement des frais payés pour le compte.",
          CARD_03_CONTENT_2:
            'Après avoir réussi les deux étapes, vous devenez un Trader Officiel V Prop. Vous obtenez un compte financé, commencez à gagner des profits réels et devenez éligible au remboursement complet des frais du défi lors de votre premier paiement.'
        }
      },
      CHALLENGE: {
        TITLE: 'Challenge V Prop',
        TITLE1: 'Conditions de trading',
        CHALLENGE_TYPE: 'Type de challenge',
        INSTANT: 'Instantané',
        STEP1: '1 étape',
        STEP2: '2 étapes',
        ACCOUNT_TYPE: 'Type de compte',
        ACCOUNT_BALANCE: 'Solde du compte',
        QUICK_OVERVIEW: 'APERÇU RAPIDE',
        fees: 'Frais',
        profitTarget: 'Objectif de profit',
        maxDailyLoss: 'Perte quotidienne maximale',
        maxTotalLoss: 'Perte totale maximale',
        minTradeDays: 'Jours de trading minimum',
        totalTradePeriod: 'Période totale de trading',
        CHALLENGE_PHASE: 'Phase de challenge',
        Unlimited: 'Illimité',
        EVALUATION_PHASE: 'Phase d’évaluation',
        Free: 'Gratuit',
        Refundable: 'Remboursable',
        accountBalance: 'Solde du compte'
      }
    },
    INFO: {
      info: 'Information',
      safe: 'Gestion de la sécurité',
      bank: 'Banque',
      changeIB: 'Changer d’IB',
      INFO: {
        userName: 'Nom',
        email: 'Email',
        phone: 'Téléphone',
        birthDay: 'Date de naissance',
        gender: 'Genre',
        nationality: 'Nationalité',
        primaryCountry: 'Pays de résidence principal',
        cardType: 'Type de carte',
        identification: 'Carte d’identité',
        passport: 'Passeport',
        documentNumber: 'Numéro d’identification',
        front: 'Recto',
        reverse: 'Verso',
        apply: 'Postuler IB'
      },
      CHANGE_IB: {
        ibAccount: 'Email IB ou code d’invitation IB',
        reason: 'Raison',
        comfirm1: 'Je confirme avoir clôturé toutes les positions ouvertes',
        comfirm2: 'J’accepte de transférer tous mes comptes de trading vers le nouvel IB',
        comfirmTip: 'Veuillez accepter',
        NOTE: 'Veuillez noter :',
        TIP: `1. Les demandes de transfert IB sont soumises à examen en fonction de l’historique de trading et de dépôt.<br/>
        2. Un compte client ne peut être relié qu’à un seul affilié.<br/>
3. Un seul transfert IB est autorisé par client.`,
        SUCCESS: 'Succès'
      }
    },
    CONTACT_US: {
      TIP: "L'équipe multilingue mondiale de V Prop Trader est à votre disposition pour vous aider et vous offrir une expérience de trading inégalée",
      Contact: 'Contactez votre agent commercial'
    },
    TICKETS: {
      ADD_TICKET: 'Ajouter un ticket',
      requestNo: 'Numéro de demande',
      describe: 'Description',
      replyContent: 'Contenu de la réponse',
      state: 'État',
      createTime: 'Date de création',
      SUCCESS: 'Ticket créé avec succès'
    },
    PAY_OUT: {
      TITLE: 'Bienvenue dans la section des paiements.',
      SUBTITLE: 'Prêt à demander votre paiement ?',
      DESCRIPTION:
        'Veuillez cliquer sur le bouton de demande de paiement puis remplir les informations requises, notre équipe vous contactera pour la suite.',
      REQUEST_PAYOUT: 'Demander un paiement',
      REQUEST: {
        TITLE: 'Demander un nouveau paiement'
      }
    },
    EVALUATION: {
      RATE_TIP: 'Comment évaluez-vous votre expérience ?',
      TELL_MORE: 'Dites-nous en plus sur votre expérience',
      TELL_MORE_LINK: 'Lisez nos directives pour les évaluateurs',
      WHITE_REVIEW_LINK: 'Comment rédiger un avis utile',
      REVIEW_TITLE: 'Donnez un titre à votre avis',
      EXPERIENCE_DATE: "Date de l'expérience",
      EXPERIENCE_DATE_TIP:
        "Votre avis doit porter sur une expérience passée qui a eu lieu au cours des 12 derniers mois. L'affichage d'une date permet aux autres de savoir que cet avis est authentique.",
      SUBMIT_LINK: 'basé sur une expérience authentique',
      SUBMIT_TIP: "En soumettant cet avis, vous confirmez qu'il est ",
      SUBMIT_TIP1: " et que vous n'avez reçu aucune incitation pour l'écrire.",
      SUMIT_BUTTON: "Soumettre l'avis",
      REMARK_ERROR: 'Veuillez saisir votre expérience',
      TITLE_ERROR: 'Veuillez saisir votre titre',
      DATE_ERROR: 'Veuillez choisir votre date'
    },
    FUND: {
      DEPOSIT_PAGE_TITLE:
        "Veuillez noter :<br /><br />1. V Prop Trader n'accepte strictement aucun paiement de tiers. Tous les fonds déposés sur votre compte de trading doivent être au même nom que votre compte de trading V Prop Trader.<br /><br />2. Les clients reconnaissent qu'ils peuvent être tenus de fournir des informations sur la (les) source(s) du (des) dépôt(s), leur patrimoine en général et toute autre information que V Prop Trader juge nécessaire pour identifier l'origine des fonds lors du traitement d'une demande de dépôt et acceptent de fournir toutes les informations requises par V Prop Trader. Le défaut de fournir les informations requises peut entraîner des retards importants dans le traitement de vos demandes. V Prop Trader ne sera pas responsable des retards ou des pertes subis en raison de ce retard.<br /><br />3. Le client comprend que soumettre une demande de dépôt ne constitue pas une acceptation des fonds par V Prop Trader. Si votre compte est proche ou en appel de marge, veuillez vous assurer que vous avez d'autres dispositions en place.<br /><br />4. V Prop Trader ne sera pas responsable des retards/erreurs causés par les systèmes de paiement.<br /><br />5. V Prop Trader ne sera pas responsable des frais (c'est-à-dire frais de conversion, frais d'avance de trésorerie, etc.) que l'institution financière émettrice ou les prestataires de paiement tiers peuvent vous facturer pour l'envoi de paiements.",
      DEPOSIT: {
        temporarily:
          'Le virement bancaire local est temporairement en maintenance, veuillez choisir une autre méthode de dépôt',
        local: 'Virement local',
        localTip:
          "Une fois le virement effectué, veuillez compléter le formulaire ci-dessous et joindre une capture d'écran ou une photo de votre reçu de virement. Veuillez vous assurer que votre nom complet, numéro de compte et montant du virement sont clairement visibles sur le reçu de virement afin que nous puissions traiter votre virement.<br/><br/>Nous traiterons votre virement immédiatement après soumission. Veuillez patienter.",
        des: 'Comment effectuer un dépôt<br /><br />1. Remplissez le formulaire ci-dessous et cliquez sur "Soumettre"<br /><br />2. Vous serez redirigé vers une nouvelle fenêtre<br /><br />3. Suivez les instructions dans la nouvelle fenêtre pour compléter le paiement',
        BACK: 'Retour',
        usdtAmount: 'Veuillez saisir le montant',
        usdtAmountTip: 'Le montant minimum de dépôt est ',
        bankName: 'Nom de la banque',
        exchangeRate: 'Taux de change',
        realAmount: 'Montant réel',
        success: 'Dépôt créé avec succès'
      },
      WITHDRAW: {
        account: 'Compte',
        TIP: "Veuillez d'abord lier votre carte bancaire ou adresse de portefeuille",
        goBind: 'Aller lier'
      },
      TRANSACTION: {
        total_deposit: 'Dépôt Total',
        total_withdraw: 'Retrait Total',
        createTime: 'Date',
        currency: 'Devise',
        realCurrencyAmount: 'Montant',
        status: 'Statut',
        SEARCH: 'Rechercher',
        Account: 'Compte'
      }
    }
  },
  VERIFY: {
    VERIFY: 'Vérifier',
    noVerify: 'Non vérifié',
    verified: 'Vérifié',
    underReview: 'En cours de vérification',
    accountOpening: {
      title: 'Ouverture de compte',
      verify: 'Vérification de l’ouverture de compte',
      accountOpeningTip:
        'Après avoir terminé la vérification de l’ouverture de compte, vous pouvez effectuer un dépôt.',
      firstName: 'Prénom',
      lastName: 'Nom',
      gender: 'Genre',
      birthday: 'Date de naissance',
      nationality: 'Nationalité',
      nationalityTip:
        'Nous n’offrons pas nos services aux résidents de certaines juridictions telles que le Canada, la Malaisie, la Roumanie, Singapour, les États-Unis et aux juridictions figurant sur les listes de sanctions du GAFI et de l’UE/ONU.',
      areaCode: 'Indicatif régional',
      phoneNumber: 'Numéro de téléphone',
      man: 'Homme',
      woman: 'Femme'
    },
    demand: 'Demande',
    requirements: 'Exigences',
    permission: 'Autorisation',
    selfInfo: 'Informations personnelles',
    accountSetting: 'Paramètres du compte',
    tradingAccount: 'Compte de trading',
    Deposit: 'Dépôt',
    identification: {
      approve: 'Approbation de l’identification',
      tip: 'Téléchargez une preuve d’identité pour débloquer les droits de trading',
      type: 'Type de carte',
      identification: 'Carte d’identité',
      passport: 'Passeport',
      idNumber: 'Numéro d’identification',
      frontUrl: 'Image recto',
      reverseUrl: 'Image verso'
    },
    userInfo: 'Informations utilisateur',
    IdentificationPhoto: 'Photo d’identification',
    trading: 'Trading',
    SUBMIT: 'Soumettre',
    CANCEL: 'Annuler',
    success: 'Succès'
  },
  LOGIN: 'Connexion',
  AFFILIATE: {
    PAGE_TITLE: 'Affiliation',
    BANNER: {
      PARTNER_TEXT: 'Partenaire V Prop Trader',
      COMMISSION_STRUCTURE: 'Structure de commission',
      EARN_UP_TO: 'Gagnez jusqu’à 20% de commission versée pour chacun de vos parrainages !'
    },
    JOIN_PROGRAMME: {
      TITLE: 'Rejoignez notre programme d’affiliation',
      SUBTITLE: 'Exploitez votre potentiel au maximum',
      DESCRIPTION:
        'Aide les traders manquant de capital ou faisant face à des barrières psychologiques à libérer leur potentiel de trading grâce à notre programme d’affiliation ! Faites connaître notre projet pour les aider à progresser, et soyez justement récompensé. Notre programme d’affiliation comprend différents niveaux et avantages que vous pouvez atteindre progressivement.'
    },
    COMMISSION_TIERS: {
      TITLE: 'Affiliation V Prop Trader',
      SUBTITLE: 'Structure de commission',
      DESCRIPTION: 'Gagnez jusqu’à 20% de commission versée pour chacun de vos parrainages !'
    },
    GET_STARTED: {
      TITLE: 'Prêt à commencer ?',
      DESCRIPTION:
        'Inscrivez-vous via le lien ci-dessous pour accéder à votre lien d’affiliation personnalisé — c’est rapide, simple et sans tracas.',
      REGISTER_BUTTON: 'S’inscrire'
    }
  },
  ABOUT_US: {
    PAGE_TITLE: 'À propos de nous',
    BANNER: {
      TITLE: 'À propos de nous',
      SUBTITLE: 'V Prop Trader - La Victoire Commence Ici!'
    },
    STORY: {
      TITLE: 'L’histoire de V Prop Trader',
      DESCRIPTION_LINE1:
        'Nous contribuions chacun au système de trading de l’autre tout en apportant différentes idées sur la gestion de l’argent et des risques.',
      DESCRIPTION_LINE2:
        'Malgré nos différentes approches du trading, nous convenons mutuellement que le professionnalisme ne peut être atteint que par une discipline stricte dans le respect de ses propres règles. En maintenant une autodiscipline rigoureuse, on atteint un point où l’esprit d’équipe et la supervision discrète des autres traders forment la base d’un trading consciencieux et réussi.'
    },
    MISSION: {
      TITLE: 'Notre mission',
      DESCRIPTION_LINE1:
        'Nous développons continuellement ce projet pour en faire une société d’investissement internationale. Ce changement nous permettra de créer une plateforme mondiale où, à certains moments, nous pourrons offrir une composition unique de traders de détail tradant pour notre société à des investisseurs avec la possibilité d’investir dans un portefeuille de traders de leur choix.',
      DESCRIPTION_LINE2:
        'Rassemblons-nous pour créer une communauté mondiale de traders de détail performants et bâtir un portefeuille d’investissement sans précédent dans le monde.'
    },
    TEAM: {
      TITLE: 'Notre équipe',
      DESCRIPTION_LINE1:
        'V Prop Trader est un lieu où le talent est valorisé et cultivé. Notre équipe est composée de professionnels très engagés, mais ce qui fait vraiment le succès de V Prop Trader, c’est la coopération étroite entre nos équipes et l’esprit convivial qui règne dans notre société. Grâce à un tel environnement, nous pouvons développer nos compétences individuellement et en équipe.',
      DESCRIPTION_LINE2:
        'Chaque collègue est un expert dans son domaine, tout comme nos V Prop Traders sont des experts du trading. Plus il y a de V Prop Traders, plus il faut de membres dans l’équipe V Prop Trader pour répondre à leurs besoins. Offrir un service client complet, créer un environnement de trading analytique avec les meilleures conditions possibles, ou fournir une éducation de haut niveau – tout cela fait partie de notre objectif. Le trading est notre passion.'
    }
  }
}

// 在线客服
const CHAT = {
  beginAt: 'Commencé à',
  aiTip: "Si l'IA n'a pas résolu votre problème, veuillez cliquer ici",
  noLogin: "Le compte actuel n'est pas connecté. Voulez-vous vous connecter immédiatement?",
  closed: 'Session fermée',
  hotQuestion: 'Vous pouvez cliquer sur les questions fréquentes :',
  typeMessage: 'Tapez un message',
  rateChat: 'Évaluez ce chat',
  thank: 'Merci pour votre évaluation',
  your_account_manager: 'Votre gestionnaire de compte',
  out_line_tip:
    'est actuellement hors ligne. Vous pouvez laisser un message et il vous contactera dès que possible pendant les heures de travail, ou vous pouvez interroger votre assistant IA',
  TITLE: 'Live Chat',
  USER_DESC: "Service Client Médaille d'Or",
  PLACEHOLDER: 'Veuillez saisir votre question',
  RATE_TITLE: 'Votre problème a-t-il été résolu ?',
  RATE_TEXT1: 'Très Insatisfait',
  RATE_TEXT2: 'Insatisfait',
  RATE_TEXT3: 'Neutre',
  RATE_TEXT4: 'Satisfait',
  RATE_TEXT5: 'Très Satisfait',
  RATE_BTN: 'Soumettre',
  whatsappTip: 'Veuillez saisir votre email ou WhatsApp',
  descTip: 'Veuillez saisir la description du problème',
  PROBLEM_LIST_TIP: 'Vous pouvez poser des questions comme :'
}

export default {
  ...TEXTS,
  CHAT,
  PC: PC_TEXT,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
