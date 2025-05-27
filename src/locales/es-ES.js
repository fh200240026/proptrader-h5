export const BACK_ORIGIN_IFRAME_KEYS = {
  PAY: 'pay',
  PAY_TITLE: 'Pagar'
}

export const TEXTS = {
  // 标签页
  TABS: {
    EMAIL: 'Correo',
    PHONE: 'Teléfono',
    SIGN_IN: 'Iniciar sesión',
    REGISTER: 'Registrarse'
  },
  // 输入框占位符
  PLACEHOLDERS: {
    LOGIN: 'WhatsApp/Correo/Teléfono',
    WHATSAPP: 'WhatsApp',
    EMAIL: 'Correo',
    PHONE: 'Teléfono',
    PASSWORD: 'Contraseña',
    NEW_PASSWORD: 'Nueva contraseña',
    COUNTRY: 'País',
    VERIFICATION_CODE: 'Enviar código',
    REFERRER: 'Referente (Opcional)'
  },
  // 按钮文本
  BUTTONS: {
    LOGIN: 'Iniciar sesión',
    REGISTER: 'Registrarse',
    HOME: 'Inicio',
    SUBMIT: 'Enviar',
    OK: 'Aceptar',
    CANCEL: 'Cancelar',
    CONFIRM: 'Confirmar',
    BACK: 'Volver',
    SEND_CODE: 'Enviar código',
    REGISTER_ACCOUNT: 'Registrar cuenta',
    START_CHALLENGE: 'Comenzar desafío',
    START_CHALLENGE_HEADER: 'Comenzar desafío',
    INSTALL_APP: 'Instalar aplicación',
    DOWNLOAD_APP: 'Descargar aplicación',
    DOWNLOAD: 'Descargar',
    CONTINUE_BROWSER: 'Continuar usando el navegador',
    SIGN_IN: 'Iniciar sesión',
    REMEMBER_ME: 'Recordarme',
    INVITE_FRIENDS: 'Invitar amigos'
  },
  // 链接文本
  LINKS: {
    REGISTER: 'Registrarse',
    FORGOT_PASSWORD: '¿Olvidaste tu contraseña?',
    BACK: 'Volver',
    PRIVACY_POLICY: 'Política de privacidad'
  },
  // 选择器标题
  PICKERS: {
    AREA_CODE: 'Seleccionar área',
    COUNTRY: 'Seleccionar país',
    LANGUAGE: 'Seleccionar idioma',
    REGISTER_TYPE: 'Seleccionar tipo de registro'
  },
  // 页面标题
  TITLES: {
    LOGIN: 'Iniciar sesión',
    REGISTER: 'Registrarse',
    FORGOT_PASSWORD: 'Olvidé mi contraseña'
  },
  // 表单标签
  LABELS: {
    EMAIL: 'Correo electrónico',
    PHONE: 'Teléfono',
    PASSWORD: 'Contraseña'
  },
  // 同意条
  CONSENT: {
    TEXT: 'Doy mi consentimiento para que V Prop Trader utilice los datos para información de productos/servicios, ofertas, eventos y soporte de aplicaciones. Puede darse de baja en cualquier momento. Para más detalles, consulte nuestra'
  },
  // 提示文本
  TIPS: {
    FORGOT_PASSWORD:
      'Introduzca la dirección de correo electrónico de su cuenta para restablecer su contraseña.'
  },
  // 优惠券相关文本
  COUPONS: {
    TITLE: 'Mis cupones',
    REFERRAL: {
      TITLE: 'Cupón de referido',
      FREE: 'Gratis',
      ACCOUNT_SIZE: 'Tamaño de la cuenta',
      COPY_LINK: 'Haga clic para copiar el enlace de invitación',
      EMPTY_TEXT: 'No hay cupones disponibles'
    },
    LOYALTY: {
      TITLE: 'Cupón de lealtad',
      TO_BE_USED: 'Para usar'
    },
    VIP: {
      TITLE: 'Cupón VIP',
      TO_BE_USED: 'Para usar'
    }
  },
  ACCOUNT: {
    TITLE: 'Desafío de Trader Prop',
    TRADING_CONDITIONS: 'Condiciones de trading',
    ACCOUNT_BALANCE: 'Saldo de la cuenta (USD)',
    FEES: 'Tarifas',
    PROFIT_TARGET: 'Objetivo de beneficio',
    MAX_DAILY_LOSS: 'Pérdida máxima diaria',
    MAX_TOTAL_LOSS: 'Pérdida máxima total',
    MIN_TRADING_DAYS: 'Días mínimos de trading',
    TOTAL_TRADING_PERIOD: 'Periodo total de trading',
    SHOW_ALL: 'Mostrar todo',
    SHOW_LESS: 'Mostrar menos',
    BUY_ONE_GET_ONE_FREE: 'Comprar uno, obtener uno gratis'
  },
  // 排行榜相关文本
  LEADERBOARD: {
    TITLE: 'Clasificación',
    ALL: 'Todos',
    NAME: 'Nombre',
    PROFIT: 'Beneficio',
    EQUITY: 'Capital',
    ACCOUNT_SIZE: 'Tamaño de cuenta',
    GAIN: 'Ganancia %',
    COUNTRY: 'País'
  },
  // Challenge Rules 相关文本
  CHALLENGE_RULES: {
    TITLE: 'Cómo funciona',
    HEADER: {
      TITLE: 'Cómo funciona el Desafío de Trader Prop',
      DESCRIPTION:
        'Supere con éxito la Fase de Desafío y la Fase de Evaluación para convertirse en un Trader Prop.'
    },
    STEP_1: {
      NUMBER: 'PASO 01',
      TITLE: 'Fase de Desafío',
      DESCRIPTION:
        'El Desafío Vebson está diseñado para educar a los traders y ayudarles a dominar hábitos de trading efectivos. Los participantes muestran sus habilidades adhiriéndose a nuestros Objetivos de Trading, que se basan en principios esenciales de gestión de riesgos. Al completar con éxito el Desafío Vebson, los traders avanzan a la fase de evaluación.',
      RULES: {
        PROFIT: 'Objetivo de beneficio 10%',
        LOSS: 'Límites de pérdida 10%',
        TIME: 'Sin límite de tiempo'
      }
    },
    STEP_2: {
      NUMBER: 'PASO 02',
      TITLE: 'Fase de Evaluación',
      DESCRIPTION:
        'La etapa de evaluación confirma las habilidades que los traders mostraron durante el Desafío Vebson. En esta fase, los Objetivos de Trading se simplifican, con el Objetivo de Beneficio reducido a la mitad, mientras que las Reglas de Pérdida Máxima permanecen sin cambios. Al completar con éxito, los traders son reconocidos como Traders Prop.',
      RULES: {
        PROFIT: 'Objetivo de beneficio 5%',
        LOSS: 'Límites de pérdida 10%',
        TIME: 'Sin límite de tiempo'
      }
    },
    STEP_3: {
      NUMBER: 'PASO 03',
      TITLE: 'Convertirse en un Trader Prop',
      DESCRIPTION:
        'Al completar con éxito ambas fases, los traders demuestran su dominio del trading. Como Trader Prop, se les concede acceso a una cuenta de trading financiada, permitiéndoles operar y obtener beneficios. Además, los Traders Prop son elegibles para un reembolso de la tarifa pagada durante la fase de Desafío.',
      RULES: {
        PROFIT: 'Sin objetivo de beneficio',
        LOSS: 'Límites de pérdida 10%',
        REFUND: 'Obtener reembolso'
      }
    }
  },

  TRADING_CONDITIONS_INFO: {
    fees: {
      title: 'Comisiones',
      message:
        'La comisión se te reembolsa con la primera recompensa cuando te conviertes en un Trader V Prop.',
      message_two:
        'La comisión se te reembolsa con la primera recompensa cuando te conviertes en un Trader V Prop.',
      message_instant: `La comisión se te reembolsa con la primera recompensa cuando te conviertes en un Trader V Prop.`
    },
    profitTarget: {
      title: 'Objetivo de Beneficio',
      message:
        'El Objetivo de Beneficio en un Desafío V Prop Trader se establece en el 10% del saldo inicial. Un objetivo de beneficio significa que un trader alcanza un beneficio en la suma de posiciones cerradas en la cuenta de trading asignada en cualquier momento durante el Período de Trading ilimitado. Además, ten en cuenta que para avanzar a la siguiente fase, todas las posiciones deben estar cerradas. Por ejemplo: Si operas el Desafío V Prop Trader con un saldo de cuenta de $100,000, tu objetivo de beneficio es $10,000 en el Desafío V Prop Trader.',
      message_two:
        'El Objetivo de Beneficio en un Desafío V Prop Trader se establece en el 10% del saldo inicial y el 5% en la Evaluación. Un objetivo de beneficio significa que un trader alcanza un beneficio en la suma de posiciones cerradas en la cuenta de trading asignada en cualquier momento durante el Período de Trading ilimitado. Además, ten en cuenta que para avanzar a la siguiente fase, todas las posiciones deben estar cerradas. Por ejemplo: Si operas el Desafío V Prop Trader con un saldo de cuenta de $100,000, tu objetivo de beneficio es $10,000 en el Desafío V Prop Trader y luego $5,000 en la Verificación.',
      message_instant: `El Objetivo de Beneficio en un Desafío V Prop Trader se establece en el 10% del saldo inicial y el 5% en la Evaluación. Un objetivo de beneficio significa que un trader alcanza un beneficio en la suma de posiciones cerradas en la cuenta de trading asignada en cualquier momento durante el Período de Trading ilimitado. Además, ten en cuenta que para avanzar a la siguiente fase, todas las posiciones deben estar cerradas. Por ejemplo: Si operas el Desafío V Prop Trader con un saldo de cuenta de $100,000, tu objetivo de beneficio es $10,000 en el Desafío V Prop Trader y luego $5,000 en la Verificación.`,
      message_dynamic:
        'El Objetivo de Beneficio en un Desafío V Prop Trader se establece en el {targetRate}% del saldo inicial. Un objetivo de beneficio significa que un trader alcanza un beneficio en la suma de posiciones cerradas en la cuenta de trading asignada en cualquier momento durante el Período de Trading ilimitado. Además, ten en cuenta que para avanzar a la siguiente fase, todas las posiciones deben estar cerradas. Por ejemplo: Si operas el Desafío V Prop Trader con un saldo de cuenta de $100,000, tu objetivo de beneficio es ${targetAmount} en el Desafío V Prop Trader.'
    },
    maxDailyLoss: {
      title: 'Pérdida Diaria Máxima',
      message:
        'Esta regla también puede llamarse "stop-loss diario del trader". Según nuestras reglas, esto se establece como un 4% del saldo inicial de la cuenta. La regla dice que en cualquier momento del día [CE(S)T = Hora central europea (de verano)], el resultado de todas las posiciones cerradas en suma con las ganancias/pérdidas flotantes actualmente abiertas no debe alcanzar el límite de pérdida diaria determinado. La fórmula de cálculo:<br/><br/>Pérdida diaria actual = resultados de posiciones cerradas este día + resultado de posiciones abiertas.<br/><br/>Por ejemplo, en el caso de un V Prop Trader Challenge con un saldo inicial de cuenta de $200,000, el límite de Pérdida Diaria Máxima es de $8,000. Si pierdes $6,000 en tus operaciones cerradas, tu cuenta no debe disminuir más de $2,000 ese día. Tampoco debe ir a -$2,000 en tus pérdidas flotantes abiertas. El límite incluye comisiones y swaps.<br/><br/>Viceversa, si ganas $5,000 en un día, entonces puedes permitirte perder $13,000, pero no más que eso. Una vez más, recuerda que tu Pérdida Diaria Máxima cuenta también tus operaciones abiertas. Por ejemplo, si en un día tienes operaciones cerradas con una pérdida de $6,000 y luego abres una nueva operación que entra en una pérdida flotante de -$3,700 pero termina positiva al final, desafortunadamente, ya es demasiado tarde. En un momento, tu pérdida diaria fue de -$9,700 en el equity, que es más que la pérdida permitida de $8,000.<br/><br/>¡Ten cuidado, ya que la Pérdida Diaria Máxima se reinicia a medianoche CE(S)T! Digamos que un día tuviste una ganancia de $4,000. El mismo día, tienes una posición abierta con una pérdida flotante actual de $11,000. Ese día, no se viola el límite de pérdida diaria máxima. La pérdida diaria actual es de $7,000 ($4,000 de ganancia cerrada - $11,000 de posición abierta). Sin embargo, si mantienes esta posición con una pérdida abierta de $11,000 después de medianoche, se violará el límite de pérdida diaria. Esto se debe a que la ganancia del día anterior no cuenta para un nuevo día y la pérdida abierta de $11,000 excede la pérdida diaria máxima permitida de $8,000.<br/><br/>El tamaño de la Pérdida Diaria Máxima le da al trader suficiente espacio para operar y garantiza un riesgo diario claramente definido para el inversor. Tanto el trader como el inversor se benefician de esta regla, ya que el valor de la cuenta no caerá por debajo del límite. Esa es también la razón por la que el límite de Pérdida Diaria Máxima incluye tus posibles pérdidas flotantes.',
      message_two:
        'Esta regla también puede llamarse "stop-loss diario del trader". Según nuestras reglas, esto se establece como un 5% del saldo inicial de la cuenta. La regla dice que en cualquier momento del día [CE(S)T = Hora central europea (de verano)], el resultado de todas las posiciones cerradas en suma con las ganancias/pérdidas flotantes actualmente abiertas no debe alcanzar el límite de pérdida diaria determinado. La fórmula de cálculo:<br/><br/>Pérdida diaria actual = resultados de posiciones cerradas este día + resultado de posiciones abiertas.<br/><br/>Por ejemplo, en el caso de un V Prop Trader Challenge con un saldo inicial de cuenta de $200,000, el límite de Pérdida Diaria Máxima es de $10,000. Si pierdes $8,000 en tus operaciones cerradas, tu cuenta no debe disminuir más de $2,000 ese día. Tampoco debe ir a -$2,000 en tus pérdidas flotantes abiertas. El límite incluye comisiones y swaps.<br/><br/>Viceversa, si ganas $5,000 en un día, entonces puedes permitirte perder $15,000, pero no más que eso. Una vez más, recuerda que tu Pérdida Diaria Máxima cuenta también tus operaciones abiertas. Por ejemplo, si en un día tienes operaciones cerradas con una pérdida de $6,000 y luego abres una nueva operación que entra en una pérdida flotante de -$5,700 pero termina positiva al final, desafortunadamente, ya es demasiado tarde. En un momento, tu pérdida diaria fue de -$11,700 en el equity, que es más que la pérdida permitida de $10,000.<br/><br/>¡Ten cuidado, ya que la Pérdida Diaria Máxima se reinicia a medianoche CE(S)T! Digamos que un día tuviste una ganancia de $4,000. El mismo día, tienes una posición abierta con una pérdida flotante actual de $13,000. Ese día, no se viola el límite de pérdida diaria máxima. La pérdida diaria actual es de $9,000 ($4,000 de ganancia cerrada - $13,000 de posición abierta). Sin embargo, si mantienes esta posición con una pérdida abierta de $13,000 después de medianoche, se violará el límite de pérdida diaria. Esto se debe a que la ganancia del día anterior no cuenta para un nuevo día y la pérdida abierta de $13,000 excede la pérdida diaria máxima permitida de $10,000.<br/><br/>El tamaño de la Pérdida Diaria Máxima le da al trader suficiente espacio para operar y garantiza un riesgo diario claramente definido para el inversor. Tanto el trader como el inversor se benefician de esta regla, ya que el valor de la cuenta no caerá por debajo del límite. Esa es también la razón por la que el límite de Pérdida Diaria Máxima incluye tus posibles pérdidas flotantes.',
      message_instant: `Esta regla también puede llamarse "stop-loss diario del trader". Según nuestras reglas, esto se establece como un 3% del saldo inicial de la cuenta. La regla dice que en cualquier momento del día [CE(S)T = Hora central europea (de verano)], el resultado de todas las posiciones cerradas en suma con las ganancias/pérdidas flotantes actualmente abiertas no debe alcanzar el límite de pérdida diaria determinado. La fórmula de cálculo:
        <br/><br/>
        Pérdida diaria actual = resultados de posiciones cerradas este día + resultado de posiciones abiertas.
        <br/><br/>
        Por ejemplo, en el caso de un Desafío V Prop Trader con un saldo inicial de cuenta de $200,000, el límite de Pérdida Diaria Máxima es de $6,000. Si pierdes $4,000 en tus operaciones cerradas, tu cuenta no debe disminuir más de $2,000 ese día. Tampoco debe ir a -$2,000 en tus pérdidas flotantes abiertas. El límite incluye comisiones y swaps.
        <br/><br/>
        Viceversa, si ganas $5,000 en un día, entonces puedes permitirte perder $11,000, pero no más que eso. Una vez más, recuerda que tu Pérdida Diaria Máxima cuenta también tus operaciones abiertas. Por ejemplo, si en un día tienes operaciones cerradas con una pérdida de $4,000 y luego abres una nueva operación que entra en una pérdida flotante de -$3,700 pero termina positiva al final, desafortunadamente, ya es demasiado tarde. En un momento, tu pérdida diaria fue de -$7,700 en el equity, que es más que la pérdida permitida de $6,000.
        <br/><br/>
        ¡Ten cuidado, ya que la Pérdida Diaria Máxima se reinicia a medianoche CE(S)T! Digamos que un día tuviste una ganancia de $4,000. El mismo día, tienes una posición abierta con una pérdida flotante actual de $7,000. Ese día, no se viola el límite de pérdida diaria máxima. La pérdida diaria actual es de $3,000 ($4,000 de ganancia cerrada - $7,000 de posición abierta). Sin embargo, si mantienes esta posición con una pérdida abierta de $7,000 después de medianoche, se violará el límite de pérdida diaria. Esto se debe a que la ganancia del día anterior no cuenta para un nuevo día y la pérdida abierta de $7,000 excede la pérdida diaria máxima permitida de $6,000.
        <br/><br/>
        El tamaño de la Pérdida Diaria Máxima le da al trader suficiente espacio para operar y garantiza un riesgo diario claramente definido para el inversor. Tanto el trader como el inversor se benefician de esta regla, ya que el valor de la cuenta no caerá por debajo del límite. Esa es también la razón por la que el límite de Pérdida Diaria Máxima incluye tus posibles pérdidas flotantes.`,
      message_dynamic: `Esta regla también puede llamarse "stop-loss diario del trader". Según nuestras reglas, esto se establece como un {maxDailyLossRate}% del saldo inicial de la cuenta. La regla dice que en cualquier momento del día [CE(S)T = Hora central europea (de verano)], el resultado de todas las posiciones cerradas en suma con las ganancias/pérdidas flotantes actualmente abiertas no debe alcanzar el límite de pérdida diaria determinado. La fórmula de cálculo:
<br/><br/>
Pérdida diaria actual = resultados de posiciones cerradas este día + resultado de posiciones abiertas.
<br/><br/>
El tamaño de la Pérdida Diaria Máxima le da al trader suficiente espacio para operar y garantiza un riesgo diario claramente definido para el inversor. Tanto el trader como el inversor se benefician de esta regla, ya que el valor de la cuenta no caerá por debajo del límite. Esa es también la razón por la que el límite de Pérdida Diaria Máxima incluye tus posibles pérdidas flotantes.`
    },
    maxTotalLoss: {
      title: 'Pérdida Total Máxima',
      message:
        'Esta regla también puede llamarse "stop-loss de la cuenta". El equity de la cuenta de trading no debe, en ningún momento durante la duración de la cuenta, caer por debajo del 94% del saldo inicial de la cuenta. Para un Desafío V Prop Trader con un saldo de $100,000, significa que el equity mínimo posible de la cuenta puede ser $94,000. Nuevamente, esto es la suma de posiciones cerradas y abiertas (equity de la cuenta, no saldo). La lógica del cálculo es la misma que con la Pérdida Diaria Máxima; la única diferencia es que no se limita a un día, sino a toda la duración del período de prueba. El límite incluye comisiones y swaps. El 6% del saldo inicial de la cuenta le da al trader suficiente espacio para demostrar que su cuenta es adecuada para la inversión. Es un colchón que debería mantener al trader en el juego incluso si hubo algunas pérdidas iniciales. El inversor tiene la seguridad de que la cuenta del trader no puede caer por debajo del 94% de su valor bajo ninguna circunstancia.',
      message_two:
        'Esta regla también puede llamarse "stop-loss de la cuenta". El equity de la cuenta de trading no debe, en ningún momento durante la duración de la cuenta, caer por debajo del 90% del saldo inicial de la cuenta. Para un Desafío V Prop Trader con un saldo de $100,000, significa que el equity mínimo posible de la cuenta puede ser $90,000. Nuevamente, esto es la suma de posiciones cerradas y abiertas (equity de la cuenta, no saldo). La lógica del cálculo es la misma que con la Pérdida Diaria Máxima; la única diferencia es que no se limita a un día, sino a toda la duración del período de prueba. El límite incluye comisiones y swaps. El 10% del saldo inicial de la cuenta le da al trader suficiente espacio para demostrar que su cuenta es adecuada para la inversión. Es un colchón que debería mantener al trader en el juego incluso si hubo algunas pérdidas iniciales. El inversor tiene la seguridad de que la cuenta del trader no puede caer por debajo del 90% de su valor bajo ninguna circunstancia.',
      message_instant: `Esta regla también puede llamarse "stop-loss de la cuenta". El equity de la cuenta de trading no debe, en ningún momento durante la duración de la cuenta, caer por debajo del 95% del saldo inicial de la cuenta. Para un Desafío V Prop Trader con un saldo de $100,000, significa que el equity mínimo posible de la cuenta puede ser $95,000. Nuevamente, esto es la suma de posiciones cerradas y abiertas (equity de la cuenta, no saldo). La lógica del cálculo es la misma que con la Pérdida Diaria Máxima; la única diferencia es que no se limita a un día, sino a toda la duración del período de prueba. El límite incluye comisiones y swaps. El 5% del saldo inicial de la cuenta le da al trader suficiente espacio para demostrar que su cuenta es adecuada para la inversión. Es un colchón que debería mantener al trader en el juego incluso si hubo algunas pérdidas iniciales. El inversor tiene la seguridad de que la cuenta del trader no puede caer por debajo del 95% de su valor bajo ninguna circunstancia.`,
      message_dynamic: `Esta regla también puede llamarse "stop-loss de la cuenta". El equity de la cuenta de trading no debe, en ningún momento durante la duración de la cuenta, caer por debajo del {remainPercent}% del saldo inicial de la cuenta. Para un Desafío V Prop Trader con un saldo de $100,000, significa que el equity mínimo posible de la cuenta puede ser \${remainAmount}. Nuevamente, esto es la suma de posiciones cerradas y abiertas (equity de la cuenta, no saldo). La lógica del cálculo es la misma que con la Pérdida Diaria Máxima; la única diferencia es que no se limita a un día, sino a toda la duración del período de prueba. El límite incluye comisiones y swaps. El {maxLossRate}% del saldo inicial de la cuenta le da al trader suficiente espacio para demostrar que su cuenta es adecuada para la inversión. Es un colchón que debería mantener al trader en el juego incluso si hubo algunas pérdidas iniciales. El inversor tiene la seguridad de que la cuenta del trader no puede caer por debajo del {remainPercent}% de su valor bajo ninguna circunstancia.`
    },
    minTradingDays: {
      title: 'Días Mínimos de Trading',
      message:
        'Para cumplir con este objetivo, debes operar durante al menos 4 días durante el ciclo de duración actual. Se debe abrir al menos una posición en cada uno de estos días. Un día de trading se define como un día en el que se ejecuta al menos una operación. Si una operación se mantiene durante varios días, solo el día en que se ejecutó la operación se considera el día de trading.',
      message_two:
        'Para cumplir con este objetivo, debes operar durante al menos 4 días durante el ciclo de duración actual. Se debe abrir al menos una posición en cada uno de estos días. Un día de trading se define como un día en el que se ejecuta al menos una operación. Si una operación se mantiene durante varios días, solo el día en que se ejecutó la operación se considera el día de trading.',
      message_instant: `Debes lograr al menos 7 días mínimos rentables al final de cada período de 30 días. El primer período de 30 días comienza el día de tu primera operación. Un día mínimo rentable solo se cuenta si la ganancia del día es al menos el 0,25% del saldo de la cuenta. El período de 30 días se reinicia ya sea al final de cada ciclo o al procesar una recompensa. El incumplimiento de este requisito al final de cualquier período de 30 días resultará en una violación de las reglas.`,
      message_dynamic: `Para cumplir con este objetivo, debes operar durante al menos {minTradingDays} días durante el ciclo de duración actual. Se debe abrir al menos una posición en cada uno de estos días. Un día de trading se define como un día en el que se ejecuta al menos una operación. Si una operación se mantiene durante varios días, solo el día en que se ejecutó la operación se considera el día de trading.`
    },
    tradingPeriod: {
      title: 'Período de Trading Total',
      message:
        'La tranquilidad mental es absolutamente crucial para poder concentrarse completamente en tu desempeño de trading. No queremos poner a nuestros traders bajo una presión innecesaria y, por lo tanto, el Período de Trading es completamente ilimitado. Con V Prop Trader, puedes tomarte todo el tiempo que necesites para alcanzar tu Objetivo de Beneficio.',
      message_two:
        'La tranquilidad mental es absolutamente crucial para poder concentrarse completamente en tu desempeño de trading. No queremos poner a nuestros traders bajo una presión innecesaria y, por lo tanto, el Período de Trading es completamente ilimitado. Con V Prop Trader, puedes tomarte todo el tiempo que necesites para alcanzar tu Objetivo de Beneficio.',
      message_instant: `La tranquilidad mental es absolutamente crucial para poder concentrarse completamente en tu desempeño de trading. No queremos poner a nuestros traders bajo una presión innecesaria y, por lo tanto, el Período de Trading es completamente ilimitado. Con V Prop Trader, puedes tomarte todo el tiempo que necesites para alcanzar tu Objetivo de Beneficio.`
    },
    consistencyRewards: {
      title: 'Puntuación de Consistencia',
      message_instant: `V Prop Trader ha lanzado una métrica llamada "Puntuación de Consistencia" para permitir a los traders realizar un seguimiento de su consistencia. Este indicador mide la consistencia de trading de cada trader, donde un valor más alto indica una mayor consistencia en las operaciones, lo que podría ayudar a nuestros traders a lograr mejores resultados, que debería ser el objetivo para cualquiera que quiera permanecer en el negocio del trading durante un período más largo de tiempo.
<br/><br/>
La fórmula para el cálculo de la Puntuación de Consistencia es simple: (1 – (valor absoluto del día más rentable o perdedor / resultado absoluto de todos los días de trading)) x 100%.
<br/><br/>
Ejemplo:<br/>
Resultados del trader:<br/>
Día 1: +100<br/>
Día 2: -500<br/>
Día 3: +800
<br/><br/>
La mayor ganancia diaria fue 800.
La suma absoluta de todos los días de trading es 100 + 500 + 800 = 1400.
Puntuación de Consistencia = (1-(800/1400))x100 = 43%.）`
    }
  },
  ADD_CHALLENGE: {
    TITLE: 'Añadir Desafío',
    TRADING_ACCOUNT_CURRENCY: 'Moneda de la Cuenta de Trading',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Moneda de la Cuenta de Trading',
      message:
        'La moneda de la cuenta no se puede cambiar más tarde. Los retiros pueden convertirse a cualquier moneda en la que estén disponibles las cuentas de Desafío Prop Trader.'
    },
    COUPON_TEXT: {
      SELECTED_COUPONS: 'Cupones seleccionados ({count})',
      AVAILABLE_COUPONS: '{count} cupones disponibles',
      CHOOSE: 'Elegir'
    },
    ACCOUNT_BALANCE: 'Saldo de la Cuenta',
    ACCOUNT_BALANCE_INFO: {
      title: 'Saldo de la Cuenta',
      message:
        'Seleccione su saldo de cuenta preferido. Los saldos más altos ofrecen mayores oportunidades de trading pero también requieren inversiones iniciales más grandes.'
    },
    CHALLENGE_TYPE: {
      TITLE: 'Tipo de Desafío',
      TWO_PHASE: 'Desafío de 2 Fases',
      ONE_PHASE: 'Desafío de 1 Fase',
      INSTANT: 'Instantáneo',
      ONE_STEP: '1 Paso',
      TWO_STEP: '2 Paso'
    },
    ACCOUNT_TYPE: 'Tipo de Cuenta',
    ACCOUNT_TYPE_INFO: {
      title: 'Tipo de Cuenta',
      message:
        'Elija entre VBS Basic (apalancamiento 1:100) y VBS Pro (apalancamiento 1:30). Las cuentas Pro permiten trading nocturno y trading de noticias con un apalancamiento más conservador.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(Apalancamiento 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(Apalancamiento 1:30)'
      }
    },
    PRO_INFO:
      'Con un tipo de cuenta VBS Pro, puede mantener operaciones durante la noche y el fin de semana. También puede operar durante los lanzamientos de noticias. El apalancamiento en el tipo de cuenta Pro es 1:30.',
    INSTANT_PRO_INFO:
      'Con un tipo de cuenta VBS Pro. El apalancamiento en el tipo de cuenta Pro es 1:30.',
    TERMS_TITLE: 'TÉRMINOS Y CONDICIONES DE PROP TRADER (PTC)',
    CONFIRM_BUTTON: 'Confirmar y proceder al pago',
    BUY_ONE_GET_ONE_FREE: 'Compre uno y obtenga uno gratis',
    PROMOTION_INFO: `La Prueba Gratuita VBS de {balance} USD está disponible por \${price}. Esta promoción solo está disponible para clientes que aún no tienen una Prueba Gratuita VBS de {balance2} USD activa`,
    BUTTON: {
      CONFIRM: 'Confirmar y proceder al pago'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Precio estimado'
    },
    PAYMENT_METHOD: 'Método de Pago',
    COUPON: 'Cupón',
    NO_COUPONS_AVAILABLE: 'No hay cupones disponibles todavía',
    PLATFORM: 'Plataforma',
    TERMS_AND_CONDITIONS: 'Términos y Condiciones',
    BUY_ONE_GET_ONE_TITLE: 'Compre 1 y obtenga 1 gratis',
    BUY_ONE_GET_ONE_INFO:
      'Los usuarios que compraron con éxito un desafío de ${amount} tendrán derecho a un desafío de trader prop de ${giftAmount} gratuito.'
  },
  PAY_ORDER: {
    TITLE: 'Pagar el pedido',
    STATUS: {
      TITLE: 'El pedido ha sido recibido',
      DESCRIPTION:
        'Comenzaremos a procesar su Desafío de Trader Prop tan pronto como recibamos el pago. Sus credenciales de acceso se le enviarán por correo electrónico dentro de las 24 horas posteriores a la recepción del pago.'
    },
    LABELS: {
      ORDER_NUMBER: 'Número de pedido',
      ACCOUNT_SIZE: 'Tamaño de cuenta',
      ACCOUNT_TYPE: 'Tipo de cuenta',
      COUPON: 'Cupón',
      TRADING_ACCOUNT_CURRENCY: 'Moneda de la cuenta de trading',
      PLATFORM: 'Plataforma',
      PAYMENT_METHOD: 'Método de pago'
    },
    VALUES: {
      WALLET: 'Billetera',
      CHOOSE: 'Elegir',
      PLATFORM: 'MT5',
      ACCOUNT_TYPE: 'VBS Basic',
      CURRENCY: 'USD'
    },
    BUTTON: {
      PAY: 'Pagar el pedido'
    },
    SHEETS: {
      WALLET: {
        TITLE: 'Billetera',
        OPTIONS: [
          { label: 'Billetera', value: 'Wallet' },
          { label: 'USDT', value: 'USDT' }
        ]
      },
      COUPON: {
        TITLE: 'Seleccionar cupón disponible',
        EMPTY_TEXT: 'No hay cupones disponibles todavía'
      }
    }
  },
  ACCOUNT_LIST: {
    TITLE: 'Cuenta adquirida',
    LABELS: {
      LOGIN: 'Inicio de sesión:',
      BALANCE: 'Saldo:',
      RESULT: 'Resultado:',
      METHOD: 'Plan de cuenta:',
      ACCOUNT_PLAN: '',
      CHALLENGE_TYPE: 'Tipo de desafío:',
      STAGE: 'Etapa:'
    },
    METHOD_TYPES: {
      NORMAL: 'Cuenta Estándar',
      FREE: 'Cuenta de Prueba con Posibilidad de Retiro',
      PAY_LATER: 'Cuenta Pagar Después'
    },
    STEPS: {
      STEP_1: 'Paso 1',
      STEP_2: 'Paso 2',
      STEP_3: 'Paso 3'
    },
    STATUS: {
      SUCCESS: 'Éxito',
      FAILED: 'Fracaso',
      ONGOING: 'En Curso',
      NOT_STARTED: 'No Iniciado'
    },
    BUTTONS: {
      CREDENTIALS: 'Credenciales',
      DETAIL: 'Detalle',
      CERTIFICATE: 'Certificado'
    },
    FILTER: {
      ALL: 'TODOS',
      FAILED: 'Fallidos',
      ONGOING: 'En curso',
      UNCHALLENGED: 'Sin desafiar'
    },
    CREDENTIALS_DIALOG: {
      TITLE: 'Credenciales de inicio de sesión',
      LABELS: {
        LOGIN: 'Inicio de sesión:',
        MASTER_PASSWORD: 'Contraseña principal:',
        READ_ONLY_PASSWORD: 'Contraseña de solo lectura:',
        SERVER: 'Servidor:'
      },
      BUTTONS: {
        CHANGE: 'CAMBIAR',
        ANDROID: 'Android',
        IOS: 'IOS',
        WEB_TRADING: 'Trading web'
      },
      SERVER_NAME: 'Vebson-Server',
      PLATFORM: 'MT5',
      CHANGE_PASSWORD_DIALOG: {
        TITLE: 'Cambiar contraseña',
        NEW_PASSWORD: 'Nueva contraseña',
        CONFIRM_PASSWORD: 'Confirmar contraseña',
        PLACEHOLDERS: {
          PASSWORD: 'Por favor ingrese'
        },
        PASSWORD_RULES:
          'La contraseña debe tener al menos 8 caracteres y contener una combinación de letras mayúsculas y minúsculas, números y caracteres especiales.',
        CANCEL: 'Cancelar',
        CONFIRM: 'Aceptar',
        SUCCESS: 'Contraseña cambiada con éxito',
        ERROR: 'Error al cambiar la contraseña',
        EMPTY_PASSWORD: 'Por favor ingrese la contraseña',
        PASSWORD_MISMATCH: 'Las contraseñas no coinciden',
        INVALID_PASSWORD: 'La contraseña no cumple con los requisitos'
      }
    },
    ACTIONS: {
      CREDENTIALS: 'Ver credenciales',
      DETAIL: 'Ver detalle'
    },
    TABS: {
      ALL: 'Todos',
      STEP_1: 'Paso 1',
      STEP_2: 'Paso 2',
      FINAL: 'Final'
    },
    PROGRESS: {
      STEP_1: 'Paso 1',
      STEP_2: 'Paso 2',
      FINAL: 'Final'
    },
    GOALS: {
      PROFIT: 'Objetivo de beneficio',
      MAX_DAILY_LOSS: 'Pérdida máxima diaria',
      MAX_LOSS: 'Pérdida máxima total',
      MIN_TRADING_DAYS: 'Días mínimos de trading'
    },
    APPEND_TEXT: {
      CHALLENGE: 'Desafío',
      EVALUATION: 'Evaluación',
      PROP_TRADER: 'Trader Prop'
    }
  },
  ACCOUNT_INTRO: {
    TITLE: 'Introducción de cuenta',
    CHALLENGE: {
      TITLE: 'Desafío de Trader Prop',
      DESCRIPTION:
        'Muéstranos tus habilidades de trading. ¡Supera el Curso de Evaluación y recibe la Cuenta de Trader Prop!',
      AMOUNT: 'Opera con una Cuenta de Trader Prop de hasta $200,000',
      FEATURES: {
        FEATURE1: 'Te proporcionamos una Cuenta de Trader Prop de hasta $200,000',
        FEATURE2: 'Demuestra tus habilidades de trading',
        FEATURE3: 'Análisis Completo de Cuenta',
        FEATURE4: 'Aplicaciones Premium'
      },
      BUTTON: 'INICIAR DESAFÍO DE TRADER PROP'
    },
    FREE_TRIAL: {
      TITLE: 'Prueba Gratuita',
      DESCRIPTION: 'Domina tus habilidades',
      AMOUNT: 'Practica tu trading sin arriesgar nada',
      FEATURES: {
        FEATURE1: 'No elegible para una Cuenta de Trader Prop',
        FEATURE2: '14 días',
        FEATURE3: 'Análisis Básico de Cuenta',
        FEATURE4: 'Aplicaciones Limitadas'
      },
      BUTTON: 'PROBAR GRATIS',
      TIPS: 'Aprovecha esta oportunidad para familiarizarte con nuestros Objetivos de Trading sin arriesgar nada. Sé disciplinado y gestiona tu riesgo cuidadosamente. Nuestra Prueba Gratuita de 14 días es una versión abreviada del Desafío de Trader Prop para que practiques el trading con nosotros. Monitorea tu rendimiento en la Cuenta.'
    }
  },
  // 公共文本
  COMMON: {
    COPY_SUCCESS: 'Copiado con éxito',
    COPY_FAILED: 'Error al copiar',
    NO_CONTENT: 'No hay contenido para copiar',
    NO_DATA: 'No hay datos',
    VERIFY: 'Verificar',
    VERIFIED: 'Verificado',
    WALLET_BALANCE: 'Saldo de billetera',
    SAVE_THIS_PICTURE: 'Guardar esta imagen',
    SAVE_SUCCESS: 'Guardado con éxito',
    SAVE_FAILED: 'Error al guardar'
  },
  ERRORS: {
    FETCH_PASSWORDS_ERROR: 'Error al obtener contraseñas: {message}',
    FETCH_DOWNLOAD_LINKS: 'Error al obtener enlaces de descarga',
    OPEN_DOWNLOAD_LINK: 'Error al abrir enlace de descarga',
    DOWNLOAD_LINK_NOT_AVAILABLE: 'Enlace de descarga no disponible',
    DOWNLOAD: {
      FETCH_FAILED: 'Error al obtener enlace de descarga',
      LINK_NOT_AVAILABLE: 'Enlace de descarga no disponible',
      HANDLE_FAILED: 'Error al manejar la descarga'
    },
    // 认证相关错误
    AUTH: {
      FAILED: 'Autenticación fallida, por favor inicie sesión de nuevo',
      EXPIRED: 'Autenticación expirada, por favor inicie sesión de nuevo',
      UNAUTHORIZED: 'Acceso no autorizado, por favor inicie sesión con credenciales apropiadas'
    },
    // 登录相关错误
    LOGIN: {
      FAILED: 'Inicio de sesión fallido, por favor intente de nuevo',
      INVALID_CREDENTIALS: 'WhatsApp/correo/teléfono o contraseña inválidos',
      COMMON: 'Ocurrió un error durante el inicio de sesión'
    },
    // 注册相关错误
    REGISTER: {
      FAILED: 'Registro fallido',
      COMMON: 'Ocurrió un error durante el registro'
    },
    // 验证码相关错误
    VERIFICATION: {
      SEND_FAILED: 'Error al enviar código de verificación',
      VERIFY_FAILED: 'Error al verificar código'
    },
    // 密码相关错误
    PASSWORD: {
      RESET_FAILED: 'Error al restablecer contraseña',
      CHANGE_FAILED: 'Error al cambiar contraseña'
    },
    // 账户相关错误
    ACCOUNT: {
      CREATE_FAILED: 'Error al crear cuenta',
      FETCH_FAILED: 'Error al obtener información de la cuenta'
    },
    // 支付相关错误
    PAYMENT: {
      FAILED: 'Pago fallido',
      PROCESS_FAILED: 'Error al procesar el pago'
    },
    // 国家/地区相关错误
    COUNTRY: {
      FETCH_FAILED: 'Error al obtener lista de países'
    },
    // 复制相关错误
    COPY: {
      FAILED: 'Error al copiar',
      LINK_FAILED: 'Error al copiar enlace'
    },
    // 通用错误
    COMMON: {
      NETWORK_ERROR: 'Ocurrió un error de red',
      SERVER_ERROR: 'Ocurrió un error del servidor',
      UNKNOWN_ERROR: 'Ocurrió un error desconocido'
    },
    USER: {
      GET_INFO_FAILED: 'Error al obtener información del usuario',
      UPDATE_INFO_FAILED: 'Error al actualizar información del usuario',
      LOGOUT_FAILED: 'Error al cerrar sesión'
    },
    PERSONAL_INFO: {
      GET_INFO_FAILED: 'Error al obtener información personal',
      UPDATE_INFO_FAILED: 'Error al actualizar información personal'
    },
    BALANCE: {
      GET_BALANCE_FAILED: 'Error al obtener información de saldo'
    },
    NEXT_LEVEL: {
      FAILED: 'Error al ingresar al siguiente nivel',
      NO_LOGIN_ID: 'Error al obtener información de cuenta de la siguiente fase'
    }
  },
  // 添加账户详情相关的文本
  ACCOUNT_DETAIL: {
    TITLE: 'Detalle de Cuenta',
    TRADER_CHALLENGE: {
      TITLE: 'Desafío',
      LABELS: {
        CHALLENGE_TYPE: 'Tipo de Desafío',
        STATUS: 'Estado',
        START: 'Inicio',
        ACCOUNT_SIZE: 'Tamaño de Cuenta',
        ACCOUNT_TYPE: 'Tipo de Cuenta',
        CURRENT_PHASE: 'Fase Actual',
        PLATFORM: 'Plataforma (MT5)',
        LAST_UPDATED: 'Última actualización'
      },
      VALUES: {
        CHALLENGE_TYPE: {
          TWO_PHASE: 'Desafío de 2 Fases',
          ONE_PHASE: 'Desafío de 1 Fase'
        },
        DOWNLOAD: 'Descargar',
        CANCELED: 'Cancelado',
        VBS_BASIC: 'V Basic',
        CHALLENGE_PHASE: 'Fase de Desafío'
      }
    },
    CURRENT_RESULTS: {
      TITLE: 'Resultados Actuales',
      LABELS: {
        TODAY_PERMITTED_LOSS: 'Pérdida permitida hoy',
        MAX_PERMITTED_LOSS: 'Pérdida máxima permitida',
        TODAY_PROFIT: 'Beneficio de hoy'
      },
      INFO_MESSAGES: {
        TODAY_PERMITTED_LOSS:
          'Este valor indica el buffer de pérdida permitida que tienes en cualquier día, en relación con el capital actual de tu cuenta.',
        MAX_PERMITTED_LOSS:
          'Este valor indica el buffer de pérdida permitida total que tienes, en relación con el capital actual de tu cuenta.',
        TODAY_PROFIT:
          'Este valor muestra tu P/L cerrado y flotante medido desde la medianoche CE(S)T.'
      }
    },
    CURRENT_RESULTS_CHART: {
      TITLE: 'Resultados Actuales',
      INFO_MESSAGE: 'Información del gráfico de resultados de trading',
      NO_DATA_MESSAGE:
        'El gráfico y otros valores MetriX se actualizarán con la primera operación cerrada'
    },
    CONSISTENCY_SCORE: {
      TITLE: 'Puntuación de Consistencia',
      INFO_MESSAGE: 'Información de puntuación de consistencia de trading',
      SEGMENTS: {
        LOW: '0-30%',
        MEDIUM: '30%-80%',
        HIGH: '80%-100%'
      }
    },
    OBJECTIVES: {
      TITLE: 'Objetivos',
      INFO_MESSAGE: 'Información de objetivos de trading',
      TABLE_HEADERS: {
        TRADING: 'Objetivos\nde Trading',
        RESULTS: 'Resultados',
        SUMMARY: 'Resumen'
      },
      ITEMS: {
        TRADING_DAYS: {
          LABEL: 'Mínimo {days}\nDías de Trading',
          PASS: 'APROBADO',
          NOT_PASS: 'NO APROBADO'
        },
        MAX_DAILY_LOSS: {
          LABEL: 'Pérdida Diaria\nMáxima ${amount}',
          PASS: 'APROBADO',
          NOT_PASS: 'NO APROBADO'
        },
        MAX_LOSS: {
          LABEL: 'Pérdida Máxima\n${amount}',
          PASS: 'APROBADO',
          NOT_PASS: 'NO APROBADO'
        },
        PROFIT_TARGET: {
          LABEL: 'Objetivo de\nBeneficio ${amount}',
          PASS: 'APROBADO',
          NOT_PASS: 'NO APROBADO'
        }
      },
      BUTTONS: {
        START_PHASE_EVALUATION: 'Iniciar Fase de Evaluación',
        START_PROP_TRADER_ACCOUNT: 'Iniciar Su Cuenta de Trader Prop',
        REFRESH: 'Actualizar'
      },
      REFRESH_MESSAGES: {
        LOGIN_REQUIRED: 'Se requiere iniciar sesión para actualizar',
        REFRESH_SUCCESS: 'Datos actualizados con éxito',
        REFRESH_FAILED: 'Error al actualizar datos'
      }
    },
    STATISTICS: {
      TITLE: 'Estadísticas',
      INFO_MESSAGE: 'Información de estadísticas de trading',
      LABELS: {
        EQUITY: 'Capital',
        BALANCE: 'Saldo',
        TRADES: 'Nº de operaciones',
        LOTS: 'Lotes',
        WIN_RATE: 'Tasa de acierto',
        AVG_PROFIT: 'Beneficio promedio',
        AVG_LOSS: 'Pérdida promedio',
        AVG_RRR: 'RRR promedio',
        EXPECTANCY: 'Expectativa',
        PROFIT_FACTOR: 'Factor de beneficio',
        SHARPE_RATIO: 'Ratio de Sharpe'
      },
      INFO_MESSAGES: {
        AVG_RRR:
          'RRR (Ratio Rentabilidad-Riesgo) es la proporción entre el beneficio promedio y la pérdida promedio de las posiciones de tu cuenta. El RRR por sí solo no necesariamente indica un sistema de trading rentable si no se considera junto con la tasa de acierto.',
        EXPECTANCY:
          'La Expectativa proyecta el valor hipotético de cualquier operación futura, basado en la proporción de la tasa de acierto de tu cuenta, la tasa de pérdida y el RRR.',
        PROFIT_FACTOR:
          'El Factor de Beneficio es la proporción de los beneficios brutos divididos por las pérdidas brutas. Si el Factor de Beneficio está por encima de 1, el sistema de trading indica rentabilidad. Cuanto mayor sea el Factor de Beneficio, mejor.',
        SHARPE_RATIO: 'Rentabilidad ajustada al riesgo basada en resultados diarios.'
      }
    },
    TRADING_JOURNAL: {
      TITLE: 'Diario de Trading',
      INFO_MESSAGE:
        'Las operaciones están en la hora de la plataforma, que puede diferir de CE(S)T',
      SEARCH: {
        PLACEHOLDER: 'Buscar'
      },
      SORT: {
        PLACEHOLDER: 'Ordenar por Hora de Apertura',
        TITLE: 'Ordenar',
        OPTIONS: {
          OPEN_TIME: 'Ordenar por Hora de Apertura',
          CLOSE_TIME: 'Ordenar por Hora de Cierre',
          PROFIT: 'Ordenar por Beneficio'
        }
      },
      LABELS: {
        TICKET: 'Ticket',
        OPEN: 'Apertura',
        CLOSE: 'Cierre'
      },
      TABLE_HEADERS: {
        VOLUME: 'Volumen',
        SYMBOL: 'Símbolo',
        OPEN_PRICE: 'Precio de Apertura',
        TP: 'TP',
        SL: 'SL',
        CLOSE_PRICE: 'Precio de Cierre',
        PROFIT: 'Beneficio',
        DURATION: 'Duración'
      }
    },
    DAILY_SUMMARY: {
      TITLE: 'Resumen Diario',
      INFO_MESSAGE: 'El resumen de resultados diarios se calcula en hora CE(S)T',
      TABLE_HEADERS: {
        DATE: 'Fecha',
        TRADES: 'Operaciones',
        LOTS: 'Lotes',
        RESULTS: 'Resultados'
      }
    }
  },
  LOAD_MORE: {
    LOADING: 'Cargando...',
    NO_MORE: 'No hay más datos',
    SWIPE_MORE: 'Desliza hacia abajo para ver más'
  },
  FREE_TRIAL: {
    TITLE: 'Prueba Gratuita',
    TRADING_ACCOUNT_CURRENCY: 'Moneda de la Cuenta de Trading',
    TIPS: 'Aprovecha esta oportunidad para sentir nuestros Objetivos de Trading sin arriesgar nada. Sé disciplinado y gestiona tu riesgo cuidadosamente. Nuestra Prueba Gratuita de 14 días es una versión abreviada del Desafío de Trader Prop para que practiques el trading con nosotros. Monitorea tu rendimiento en la Cuenta.',
    TRADING_ACCOUNT_CURRENCY_INFO: {
      title: 'Moneda de la Cuenta de Trading',
      message:
        'La moneda de la cuenta no se puede cambiar más tarde. Los retiros pueden convertirse a cualquier moneda en la que estén disponibles las cuentas de Prueba Gratuita.'
    },
    ACCOUNT_BALANCE: 'Saldo de la Cuenta',
    ACCOUNT_BALANCE_INFO: {
      title: 'Saldo de la Cuenta',
      message: 'Seleccione su saldo de cuenta preferido para su cuenta de prueba gratuita.'
    },
    ACCOUNT_TYPE: 'Tipo de Cuenta',
    ACCOUNT_TYPE_INFO: {
      title: 'Tipo de Cuenta',
      message:
        'Elija entre VBS Basic (apalancamiento 1:100) y VBS Pro (apalancamiento 1:30). Las cuentas Pro permiten trading nocturno y trading de noticias con un apalancamiento más conservador.'
    },
    CURRENCY: {
      USD: 'USD',
      KR: 'KR',
      GBP: 'GBP'
    },
    ACCOUNT_TYPES: {
      BASIC: {
        NAME: 'V Basic',
        DETAIL: '(Apalancamiento 1:100)'
      },
      PRO: {
        NAME: 'V Pro',
        DETAIL: '(Apalancamiento 1:30)'
      }
    },
    PRO_INFO:
      'Con un tipo de cuenta VBS Pro, puede mantener operaciones durante la noche y el fin de semana. También puede operar durante los lanzamientos de noticias. El apalancamiento en el tipo de cuenta Pro es 1:30.',
    INSTANT_PRO_INFO:
      'Con un tipo de cuenta VBS Pro. El apalancamiento en el tipo de cuenta Pro es 1:30.',
    BUTTON: {
      CONFIRM: 'Iniciar Prueba Gratuita'
    },
    ESTIMATED_PRICE: {
      LABEL: 'Precio estimado'
    },
    BUY_ONE_GET_ONE_FREE: 'Prueba Gratuita',
    PROMOTION_INFO: `La Prueba Gratuita VBS de {balance} USD está disponible por \${price}. Esta promoción solo está disponible para clientes que aún no tienen una Prueba Gratuita VBS de {balance2} USD activa`
  },
  ME: {
    WALLET_CARD: {
      TITLE: 'Saldo de Billetera',
      BUTTONS: {
        WITHDRAW: 'Retirar Fondos',
        DEPOSIT: 'Depositar Fondos'
      }
    },
    QUICK_ACTIONS: {
      COUPONS: {
        TITLE: 'Mis Cupones'
      },
      BILLING: {
        TITLE: 'Mi Facturación'
      }
    },
    PAYOUT_SECTION: {
      TITLE: 'Pago',
      SUBTITLE: '¿Listo para solicitar tu pago?',
      DESCRIPTION:
        'Por favor, haz clic en el botón de solicitar pago y luego procede a completar la información requerida, nuestro equipo se pondrá en contacto contigo para avances adicionales.',
      BUTTON: 'Solicitar Pago'
    },
    TRANSACTION_LIST: {
      LABELS: {
        LOGIN: 'Inicio de sesión:',
        TYPE: 'Tipo',
        AMOUNT: 'Cantidad',
        STATE: 'Estado',
        CREATE_TIME: 'Fecha de creación:',
        BUTTONS: 'Certificado',
        CERTIFICATE: {
          REWARD: 'RECOMPENSA',
          PRESENTED_TO: 'Orgullosamente presentado a',
          YOUR_REWARD: 'Tu recompensa',
          DATE: 'Fecha'
        }
      },
      NO_DATA: 'No hay datos'
    },
    BUTTONS: {
      CHECK: 'Verificar',
      EDIT: 'Editar',
      LOGOUT: 'Cerrar sesión',
      DETAILS: 'Detalles'
    },
    LOGOUT_DIALOG: {
      TITLE: 'Cerrar sesión',
      MESSAGE: '¿Está seguro de que desea cerrar sesión?',
      CANCEL: 'Cancelar',
      CONFIRM: 'Seguro'
    },
    PERSONAL_CENTER: {
      TITLE: 'Centro personal',
      INFORMATION: 'Información',
      SECURITY: 'Gestión de Seguridad',
      BANK: 'Banco',
      CONTACT: 'Contáctenos',
      CONTACT_DESCRIPTION:
        'El equipo global multilingüe de V Prop Trader está disponible para ayudarte y ofrecerte una experiencia de trading sin igual',
      IB_PROGRAM: 'Programa IB',
      SUPPORT_EMAIL: 'support@vproptrader.com',
      IB_PROGRAME: {
        TITLE: 'Programa IB',
        COMMISSION_TITLE: 'Socio de Trader Prop',
        COMMISSION_SUBTITLE: 'Estructura de Comisiones',
        COMMISSION_CONTENT:
          '¡Gana hasta un 20% de comisión por cada uno de tus esfuerzos de referencia!',
        JOIN_TITLE: 'Únete a nuestro Programa de Afiliados',
        JOIN_SUBTITLE: '¡Maximiza tu potencial al máximo!',
        JOIN_DESCRIPTION: `¡Ayuda a los traders que carecen de capital o enfrentan barreras psicológicas para liberar su potencial de trading a través de nuestro Programa de Afiliados! Difunde nuestro proyecto para ayudarles a crecer y recibe la merecida recompensa. Nuestro programa de Afiliados contiene diferentes niveles y beneficios que puedes alcanzar gradualmente. Simplemente completa el formulario de registro para comenzar, y nos pondremos en contacto contigo para discutir los siguientes pasos.`,
        NOVEMBER_TITLE: `VEBSON Afiliados Noviembre 2024 - ¡subiendo las apuestas!`,
        NOVEMBER_DESCRIPTION: `Para comenzar, estamos aumentando tus comisiones en un 25% en todos los niveles solo para noviembre.\n¡No pierdas esta oportunidad limitada para maximizar tus ganancias!`,
        COMMISSION_LEVELS: {
          BRONZE: 'Bronce: 8% → Bronce +: 10%',
          SILVER: 'Plata: 10% → Plata +: 12.5%',
          GOLD: 'Oro: 15% → Oro +: 18.75%',
          PLATINUM: 'Platino: 20% → Platino +: 25%'
        },
        COMPETITION_TITLE: 'Competencia de Rendimiento',
        COMPETITION_SUBTITLE: 'Recompensas para los 3 Mejores Afiliados en Cada Nivel:',
        COMPETITION_REWARDS: {
          FIRST: '1er Lugar: 1,080 Puntos FTMO',
          SECOND: '2do Lugar: 540 Puntos FTMO',
          THIRD: '3er Lugar: 345 Puntos FTMO'
        },
        COMMISSION_CARDS: {
          BRONZE: {
            TITLE: 'BRONCE+',
            COMMISSION: '8%',
            MONTHLY: 'Comisión mensual requerida',
            AMOUNT: '€0',
            CHALLENGE: 'Desafío FTMO gratuito',
            CHALLENGE_VALUE: '—'
          },
          SILVER: {
            TITLE: 'PLATA+',
            COMMISSION: '10%',
            MONTHLY: 'Comisión mensual requerida',
            AMOUNT: '€1,000',
            CHALLENGE: 'Desafío FTMO gratuito',
            CHALLENGE_VALUE: '—'
          },
          GOLD: {
            TITLE: 'ORO+',
            COMMISSION: '15%',
            MONTHLY: 'Comisión mensual requerida',
            AMOUNT: '€2,000',
            CHALLENGE: 'Desafío FTMO gratuito',
            CHALLENGE_VALUE: '$50,000'
          },
          PLATINUM: {
            TITLE: 'PLATINO+',
            COMMISSION: '20%',
            MONTHLY: 'Comisión mensual requerida',
            AMOUNT: '€5,000',
            CHALLENGE: 'Desafío FTMO gratuito',
            CHALLENGE_VALUE: '$100,000'
          }
        },
        COMMISSIONS_LABEL: 'Comisiones',
        REWARD_TITLE: 'Recompensa por Cada Nuevo Trader que Recomiendes',
        REWARD_DESCRIPTION:
          'Te recompensaremos por cada nuevo trader orgánico que se una a través de tu enlace único.\n\nCada nuevo cliente orgánico que se una a través de tus enlaces de referencia te hará ganar una comisión muy generosa desde el 8% hasta el 20% del precio de su primer DesafíoV Prop Traderpagado.',
        LEVELS_TITLE: 'Diferentes niveles de asociación',
        LEVELS_DESCRIPTION:
          'Nuestro programa de Afiliados ahora consta de 4 niveles que se pueden alcanzar mensualmente al referir nuevos traders. Cada nivel de Recompensa tiene condiciones específicas. Cuantos más clientes refieras mensualmente, más alto será el nivel que puedas alcanzar. Cada nivel entonces trae un porcentaje de comisión diferente que va desde el 8% hasta el 20%.',
        GET_STARTED_TITLE: '¿Listo para Comenzar?',
        GET_STARTED_DESCRIPTION:
          'Cuando estés listo, completa el registro para encontrar el formulario de registro de nuestro Programa de Afiliados. Completa el formulario y envíanoslo. Nos pondremos en contacto rápidamente para discutir los pasos específicos y las oportunidades que te esperan como nuestro valioso socio.',
        REGISTER_BUTTON: 'REGISTRARSE',
        REGISTER_DIALOG: {
          TITLE: 'Registro',
          FIRST_NAME: {
            LABEL: 'Nombre',
            PLACEHOLDER: 'Nombre'
          },
          LAST_NAME: {
            LABEL: 'Apellido',
            PLACEHOLDER: 'Apellido'
          },
          BUTTONS: {
            CONFIRM: 'Aceptar',
            CANCEL: 'Cancelar'
          },
          MESSAGES: {
            REQUIRED_FIELDS: 'Por favor completa todos los campos requeridos',
            SUBMIT_SUCCESS: 'Registro enviado con éxito',
            SUBMIT_FAILED: 'Registro fallido'
          }
        }
      },
      MY_TICKETS: {
        TITLE: 'Mis Tickets',
        REQUEST_NUMBER: 'Número de Solicitud',
        DESCRIPTION: 'Descripción',
        REPLY_CONTENT: 'Contenido de Respuesta',
        CREATE_TIME: 'Fecha de Creación',
        ADD: 'Añadir',
        ADD_TICKET: 'Añadir Ticket',
        ADD_TICKET_DESCRIPTION: 'Por favor ingrese su descripción',
        ADD_TICKET_CONFIRM: 'Aceptar',
        MESSAGES: {
          REQUIRED: {
            DESCRIPTION: 'Por favor ingrese la descripción'
          },
          SUCCESS: {
            CREATED: 'Ticket creado con éxito'
          }
        }
      }
    },
    SECURITY_MANAGEMENT: {
      TITLE: 'Gestión de Seguridad',
      OLD_PASSWORD: 'Contraseña Antigua',
      NEW_PASSWORD: 'Nueva Contraseña',
      CONFIRM_PASSWORD: 'Confirmar Contraseña',
      SAVE: 'Guardar',
      MESSAGES: {
        SUCCESS: {
          PASSWORD_CHANGED: 'Contraseña cambiada con éxito'
        },
        ERROR: {
          REQUIRED: {
            PASSWORD: 'Por favor ingrese la contraseña'
          },
          INVALID: {
            PASSWORD: 'La contraseña debe tener al menos 8 caracteres'
          },
          PASSWORD_MISMATCH: 'Las contraseñas no coinciden',
          CHANGE_FAILED: 'Error al cambiar la contraseña'
        }
      }
    },
    INFORMATION: {
      TITLE: 'Información',
      BASIC_INFORMATION: 'Información básica',
      ID_INFORMATION: 'Información de identificación',
      FIRST_NAME: 'Nombre',
      LAST_NAME: 'Apellido',
      GENDER: 'Género',
      BIRTH_DAY: 'Fecha de nacimiento',
      NATIONALITY: 'Nacionalidad',
      AREA_CODE: 'Código de área',
      PHONE_NUMBER: 'Número de teléfono',
      CARD_TYPE: 'Tipo de tarjeta',
      ID_NUMBER: 'Número de identificación',
      FRONT_IMAGE: 'Imagen frontal',
      REVERSE_IMAGE: 'Imagen trasera',
      SAVE: 'Guardar',
      MESSAGES: {
        SUCCESS: {
          INFO_SAVED: 'Información guardada con éxito'
        },
        ERROR: {
          REQUIRED: {
            FIRST_NAME: 'Por favor ingrese el nombre',
            LAST_NAME: 'Por favor ingrese el apellido',
            GENDER: 'Por favor seleccione el género',
            BIRTH_DAY: 'Por favor seleccione la fecha de nacimiento',
            NATIONALITY: 'Por favor seleccione la nacionalidad',
            AREA_CODE: 'Por favor seleccione el código de área',
            PHONE_NUMBER: 'Por favor ingrese el número de teléfono',
            CARD_TYPE: 'Por favor seleccione el tipo de tarjeta',
            ID_NUMBER: 'Por favor ingrese el número de identificación',
            FRONT_IMAGE: 'Por favor cargue la imagen frontal',
            REVERSE_IMAGE: 'Por favor cargue la imagen trasera'
          },
          SAVE_FAILED: 'Error al guardar la información'
        },
        NATIONALITY_RESTRICTION:
          'No ofrecemos nuestros servicios a residentes de ciertas jurisdicciones como Canadá, Malasia, Rumania, Singapur, Estados Unidos y jurisdicciones en las listas de sanciones de FATF y UE/ONU.'
      }
    },
    BANK: {
      TITLE: 'Banco',
      ACCOUNT_TYPE: 'Tipo de cuenta',
      BANK_NAME: 'Nombre del banco',
      ACCOUNT_NUMBER: 'Número de cuenta',
      ACCOUNT_NAME: 'Nombre de la cuenta',
      DIGITAL_CURRENCY_ADDRESS: 'Dirección de moneda digital',
      STATUS: 'Estado',
      ADD_BANK_BTN: 'Añadir banco',
      MESSAGES: {
        SUCCESS: {
          BANK_ADDED: 'Banco añadido con éxito',
          BANK_UPDATED: 'Banco actualizado con éxito'
        },
        ERROR: {
          ADD_FAILED: 'Error al añadir banco',
          UPDATE_FAILED: 'Error al actualizar banco',
          UPDATE_STATE_FAILED: 'Error al actualizar el estado del banco',
          REQUIRED_FIELD: 'Por favor ingrese {field}'
        }
      },
      STATUS_TEXT: {
        ENABLED: 'Habilitar',
        DISABLE: 'Deshabilitar'
      },
      DISABLE_CONFIRM: '¿Está seguro de que desea deshabilitar esta cuenta bancaria?',
      DIALOG: {
        TITLE: 'Ilustrar',
        CONFIRM: 'Seguro',
        CANCEL: 'Cancelar'
      },
      ADD_BANK: {
        TITLE: 'Añadir banco',
        ACCOUNT_TYPE: {
          LABEL: 'Tipo de cuenta',
          PLACEHOLDER: 'Por favor seleccione'
        },
        CURRENCY: {
          LABEL: 'Moneda',
          PLACEHOLDER: 'Por favor seleccione'
        },
        BANK_NAME: {
          LABEL: 'Nombre del banco',
          PLACEHOLDER: 'Por favor ingrese el nombre del banco'
        },
        BANK_CODE: {
          LABEL: 'Código del banco',
          PLACEHOLDER: 'Por favor ingrese'
        },
        ACCOUNT_NUMBER: {
          LABEL: 'Número de cuenta',
          PLACEHOLDER: 'Por favor ingrese'
        },
        ACCOUNT_NAME: {
          LABEL: 'Nombre de la cuenta',
          PLACEHOLDER: 'Por favor ingrese'
        },
        DIGITAL_CURRENCY_ADDRESS: {
          LABEL: 'Dirección de moneda digital',
          PLACEHOLDER: 'Por favor ingrese la dirección de moneda digital'
        },
        IFSC: {
          LABEL: 'IFSC',
          PLACEHOLDER: 'Por favor ingrese IFSC'
        },
        CITY: {
          LABEL: 'Ciudad',
          PLACEHOLDER: 'Por favor ingrese la ciudad'
        },
        SAVE: 'Guardar',
        ACCOUNT_TYPES: {
          DIGITAL_CURRENCY: 'Moneda digital',
          BANK_CARD: 'Tarjeta bancaria',
          PERFECT_MONEY: 'PerfectMoney'
        }
      }
    },
    PAY_OUT: {
      TITLE: 'Pago',
      DESCRIPTION:
        'Utilice este formulario para solicitar un nuevo pago, verificaremos y nos pondremos en contacto con usted para más avances',
      NOTE_TITLE: 'Cuenta de Trading',
      NOTE: 'Nota',
      NOTE_1: 'TODAS LAS OPERACIONES DEBEN ESTAR CERRADAS, INCLUYENDO ÓRDENES PENDIENTES.',
      NOTE_2:
        'Por favor, espere al menos 15 minutos después de cerrar su última operación para solicitar un pago.',
      NOTE_3: 'El monto mínimo para un pago elegible es 50.',
      NOTE_4:
        'No puede operar durante el proceso de retiro. Puede continuar operando después de que se complete el retiro.',
      TRADING_ACCOUNT: 'Cuenta de Trading',
      PROP_TRADER_ACCOUNT: 'Cuenta de Trader Prop',
      SELECT_ACCOUNT: 'Cuenta de Trader Prop',
      AVAILABLE_CASH: 'Cantidad de efectivo disponible:',
      SUBMIT: 'Enviar',
      MESSAGES: {
        SELECT_ACCOUNT: 'Por favor seleccione una cuenta',
        SUCCESS: 'Solicitud enviada con éxito',
        ERROR: 'Error al enviar la solicitud'
      }
    }
  },
  PROMOTIONS: {
    TITLE: 'Promociones',
    PROMOTION: {
      TIME_LABEL: 'Tiempo de actividad:',
      DETAIL_TITLE: 'Detalle',
      MONDAY: 'Lunes',
      TUESDAY: 'Martes',
      WEDNESDAY: 'Miércoles',
      THURSDAY: 'Jueves',
      FRIDAY: 'Viernes',
      SATURDAY: 'Sábado',
      SUNDAY: 'Domingo'
    },
    DETAIL: {
      PARTICIPATE_BTN: 'Participar ahora',
      RECEIVE_BTN: 'Recibir',
      RECEIVE_SUCCESS: 'Recibido con éxito',
      RECEIVE_SUCCESS_WITH_COUNTDOWN:
        'Recibido con éxito, será redirigido a la página de desafío en {seconds}s',
      RECEIVE_FAILED:
        'Recepción fallida, todos los cupones han sido recolectados o el tiempo de recolección ha pasado'
    }
  },
  MY_BILLING: {
    TITLE: 'Mi Facturación',
    TABS: {
      ALL: 'TODOS',
      WAITING: 'ESPERANDO',
      SUCCESS: 'ÉXITO',
      FAIL: 'FALLIDO'
    },
    LABELS: {
      PAY: 'Pagar',
      PROP_TRADER_CHALLENGE: 'Desafío de Trader Prop',
      ACCOUNT_SIZE: 'Tamaño de cuenta',
      PROFORMA_NO: 'Proforma nº:',
      DATES: 'Fechas:',
      AMOUNT_TO_PAY: 'Importe a pagar',
      ORDER: 'Pedido',
      ACCOUNT: 'Cuenta'
    },
    BUTTONS: {
      PAY: '$',
      ADD_CHALLENGE: 'Añadir Desafío'
    }
  },
  MY_COUPONS: {
    TITLE: 'Mis Cupones',
    TABS: {
      REFERRAL: 'Cupón de Referido',
      LOYALTY: 'Cupón de Lealtad',
      VIP: 'Cupón VIP'
    },
    STATUS: {
      VALID: 'Válido',
      USED: 'Usado',
      EXPIRED: 'Expirado'
    },
    LABELS: {
      INVITE_LINK: 'Enlace de Invitación:',
      ACCOUNT_SIZE: 'Tamaño de Cuenta:',
      EXPIRE_TIME: 'Tiempo de Expiración:',
      COUPON: 'Cupón',
      NO_DATA: 'Sin Datos'
    },
    DESCRIPTION: {
      REFERRAL:
        'Cupón de amigo, puedes invitar a amigos, y cuando tu amigo realice una compra exitosa, tanto tú como tu amigo recibirán cupones de amigo.',
      LOYALTY:
        'Cupón de recompensa por lealtad.V Prop Trader evaluará la lealtad del usuario y proporcionará cupones a usuarios leales de la plataforma. Puedes recibir cupones en los siguientes casos: fallo en el desafío, dar excelentes reseñas a V Prop Trader en redes sociales u otras promociones de la plataforma.',
      VIP: 'Cupón exclusivo VIP.V Prop Trader proporciona cooperación estratégica con comunidades extensas. Los clientes recomendados por socios estratégicos deV Prop Trader recibirán cupones exclusivos VIP.'
    },
    INVITE_QR_CODE: {
      INVITE_TEXT:
        'Bhai, Únete a [[highlight]]V Prop Trader[[/highlight]] y Compra Obtén 2 Cuentas Gratis Cada Una',
      SCAN_QR_CODE: '1. Escanea el código QR',
      REGISTER_AND_GET: '2. Regístrate y comienza tu desafío',
      SAVE_THIS_PICTURE: 'Guardar esta Imagen'
    }
  },
  NOTICE_BAR: {
    NO_MESSAGES: 'Aún no hay mensajes de notificación'
  },
  // 入金记录相关文本
  DEPOSIT_RECORD: {
    TITLE: 'Registro de Depósito',
    DATE_RANGE: {
      START_TIME: 'Fecha de Inicio',
      DEADLINE: 'Fecha Límite'
    },
    TABLE: {
      DATE: 'Fecha',
      CURRENCY: 'Moneda',
      AMOUNT: 'Cantidad',
      STATUS: 'Estado'
    },
    BUTTONS: {
      ADD: 'Añadir'
    }
  },
  ADD_DEPOSIT_FUNDS: {
    TITLE: 'Añadir Fondos de Depósito',
    OPTIONS: {
      USDT: 'USDT-TRC20',
      LOCAL_TRANSFER: 'Transferencia Local'
    },
    BUTTONS: {
      SHOW_ALL: 'Mostrar todo'
    },
    LOCAL_TRANSFER: {
      TITLE: 'Transferencia Local',
      NOTICE:
        'Una vez que haya completado la transferencia, por favor complete el formulario a continuación y adjunte una captura de pantalla o foto de su recibo de transferencia. Asegúrese de que su nombre completo, número de cuenta y monto de transferencia se muestren claramente en el recibo de transferencia para que podamos procesar su transferencia.',
      BANK_NAME: 'Nombre del Banco',
      ACCOUNT_TITLE: 'Título de la Cuenta',
      ACCOUNT_NUMBER: 'Número de Cuenta',
      TRANSFER_SCREENSHOT: 'Captura de Pantalla de Transferencia',
      UPLOAD_MORE: 'Subir Más',
      AMOUNT: 'Por favor ingrese la cantidad',
      AMOUNT_PLACEHOLDER: 'Por favor ingrese',
      EXCHANGE_RATE: 'La tasa de cambio actual es',
      ACTUAL_AMOUNT: 'Después de que la transferencia sea exitosa, recibirá',
      MINIMUM_AMOUNT: 'El monto mínimo de transferencia es',
      SUBMIT: 'Enviar',
      SUCCESS: 'Enviado con éxito',
      CONFIRM:
        'Una vez que complete con éxito el desafío y obtenga ganancias, puede recibir el 80% de sus ganancias comerciales más un reembolso completo de su tarifa de desafío.\n¿Está seguro de que quiere renunciar a esta oportunidad?',
      ERRORS: {
        SCREENSHOT_REQUIRED: 'Por favor suba una captura de pantalla de transferencia',
        AMOUNT_REQUIRED: 'Por favor ingrese la cantidad',
        MINIMUM_AMOUNT: '{minAmount} es el monto mínimo de transferencia',
        MAX_SCREENSHOTS: 'Puede subir un máximo de 3 capturas de pantalla',
        SUBMIT_FAILED: 'Envío fallido'
      }
    },
    VARIOUS_TRANSFER: {
      TITLE: 'Transferencia Diversa',
      HOW_TO_DEPOSIT: 'Cómo depositar',
      NOTICE_ITEMS: {
        STEP_1: '1. Complete el formulario a continuación y haga clic en "enviar"',
        STEP_2: '2. Será redirigido a una nueva ventana',
        STEP_3: '3. Siga las instrucciones en la nueva ventana para completar el pago'
      },
      AMOUNT: {
        LABEL: 'Por favor ingrese la cantidad',
        PLACEHOLDER: 'El monto mínimo de depósito es {minAmount} USD'
      },
      EXCHANGE_RATE: 'Tasa de Cambio',
      REAL_AMOUNT: 'Cantidad Real',
      REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
      SUBMIT: 'Enviar',
      ERRORS: {
        AMOUNT_REQUIRED: 'Por favor ingrese la cantidad',
        MINIMUM_AMOUNT: 'El monto mínimo de depósito es {minAmount} USD'
      },
      SUCCESS: 'Enviado con éxito',
      FAILED: 'Envío fallido'
    }
  },
  // 出金记录相关文本
  WITHDRAW_RECORD: {
    TITLE: 'Registro de Retiro',
    DATE_RANGE: {
      START_TIME: 'Fecha de Inicio',
      DEADLINE: 'Fecha Límite'
    },
    TABLE: {
      DATE: 'Fecha',
      ACCOUNT_NO: 'Nº de Cuenta',
      AMOUNT: 'Cantidad',
      STATUS: 'Estado',
      USDT_ADDRESS: 'Dirección USDT'
    },
    BUTTONS: {
      ADD: 'Añadir'
    }
  },
  ADD_WITHDRAW_FUNDS: {
    TITLE: 'Añadir Fondos de Retiro',
    ACCOUNT: {
      LABEL: 'Cuenta',
      PLACEHOLDER: 'Por favor seleccione cuenta'
    },
    AMOUNT: {
      LABEL: 'Por favor ingrese la cantidad',
      PLACEHOLDER: 'Por favor ingrese la cantidad a retirar'
    },
    EXCHANGE_RATE: 'Tasa de Cambio',
    REAL_AMOUNT: 'Cantidad Real',
    REAL_AMOUNT_SUFFIX: 'USDT-TRC20',
    SUBMIT: 'Enviar',
    SUCCESS: 'Solicitud de retiro enviada con éxito',
    FAILED: 'Solicitud de retiro fallida',
    ERRORS: {
      AMOUNT_REQUIRED: 'Por favor ingrese la cantidad',
      MINIMUM_AMOUNT: `El monto mínimo de retiro es {minAmount} USD`,
      PLEASE_SELECT_CURRENCY: 'Por favor seleccione moneda'
    }
  },
  FAQ: {
    TITLE: 'Preguntas Frecuentes',
    SEARCH_PLACEHOLDER: 'Por favor ingrese su pregunta'
  },
  // 网络状态相关文本
  NETWORK: {
    MESSAGE: {
      ONLINE: 'Conexión de red restaurada',
      OFFLINE: 'Conexión de red perdida, algunas funciones pueden no estar disponibles',
      OFFLINE_LIMITED: 'Actualmente está desconectado, algunas funciones están limitadas',
      REDIRECT_HOME: 'Conexión de red perdida, redirigiendo a la página de inicio',
      OPERATION_FAILED: 'Conexión de red perdida, la operación no puede completarse',
      CHECK_SETTINGS: 'Error de conexión de red, por favor revise su configuración de red',
      REQUEST_FAILED: 'Error de conexión de red, solicitud fallida',
      SLOW: 'La red es lenta, por favor espere...',
      TIMEOUT: 'Tiempo de espera de red agotado, por favor intente de nuevo',
      CHUNK_LOAD_FAILED: 'Error al cargar recursos, por favor revise su red',
      RETRY: 'Reintentar'
    }
  },
  AD: {
    DOWNLOAD_APP_CONTENT:
      'Obtenga la mejor experiencia de trading con nuestra aplicación móvil. Descárguela ahora para disfrutar de funciones mejoradas y trading sin problemas en cualquier lugar.',
    ERRORS: {
      FETCH_FAILED: 'Error al obtener enlace de descarga',
      LINK_NOT_AVAILABLE: 'Enlace de descarga no disponible',
      HANDLE_FAILED: 'Error al manejar la descarga'
    }
  },
  PRIVACY_POLICY: {
    TITLE: 'Política de Privacidad',
    CONTENT: {
      LOADING_ERROR: 'Error al cargar el contenido de la política de privacidad'
    }
  },
  GUIDE: {
    STEP01: {
      TITLE: 'Trader Prop',
      DESC: 'Trader Prop es una plataforma de evaluación de trading de forex con [[highlight]]los fondos de participación más bajos del mundo[[/highlight]], ayudando a los traders a obtener cuentas financiadas a través de desafíos de evaluación.',
      NEXT_BTN: 'Siguiente',
      LI01: 'Recompensa de hasta el 80% de los beneficios simulados',
      LI02: 'Tarifas Reembolsables',
      LI03: 'Sesiones de Coaching de Rendimiento',
      LI04: 'Todas las Herramientas y Servicios de Trading'
    },
    STEP02: {
      TITLE: 'Participación Fácil',
      DESC: 'Los usuarios solo necesitan pagar la tarifa mínima de desafío de [[highlight]]$19.8, que tiene un umbral más bajo que otras plataformas de trading y no requiere ninguna pérdida de capital[[/highlight]]',
      NEXT_BTN: 'Siguiente',
      DESC1:
        'Estos incluyen – Objetivo de Beneficio, Pérdida Diaria Máxima, Pérdida Máxima, Días mínimos de trading',
      CARD_STEP_01: 'PASO 01',
      CARD_STEP_01_TITLE: 'Fase de Desafío',
      CARD_STEP_LI_01: 'Objetivo de beneficio 10%',
      CARD_STEP_LI_02: 'Pérdida Máxima 10%',
      CARD_STEP_LI_03: 'Pérdida Diaria Máxima 5%',
      CARD_STEP_LI_04: 'Días mínimos de trading 4',
      CARD_STEP_02: 'PASO 02',
      CARD_STEP_02_TITLE: 'Fase de Evaluación',
      CARD_STEP_02_LI_01: 'Objetivo de beneficio 5%'
    },
    STEP03: {
      TITLE: 'Alta Tasa de Aprobación',
      DESC: 'El [[highlight]]80%[[/highlight]] de los traders pasan el desafío de la segunda etapa para obtener [[highlight]]hasta $200,000[[/highlight]] en financiación.',
      NEXT_BTN: 'Siguiente',
      BTN: 'Comenzar',
      CARD_STEP_03: 'PASO 03',
      CARD_TITLE: 'Convertirse en un Trader Prop',
      CARD_LI_01: 'Sin objetivo de beneficio',
      CARD_LI_02: 'Pérdida Máxima 10%',
      CARD_LI_03: 'Pérdida Diaria Máxima 5%',
      CARD_LI_04: 'Obtener reembolso'
    },
    STEP04: {
      TITLE: 'Opciones de Pago Convenientes',
      DESC: 'Todos los pagos se pueden solicitar a través de Rise, con soporte para hasta 4 métodos de pago, [[highlight]]Easypaisa, JazzCash, USDT, transferencia bancaria local[[/highlight]]',
      NEXT_BTN: 'Siguiente'
    },
    STEP05: {
      TITLE: 'Altamente Reconocido por los Usuarios',
      DESC: 'Únase a la elección de más de [[highlight]]100,000 traders[[/highlight]] en todo el mundo.',
      APPLY_BTN: 'Aplicar Ahora'
    }
  },
  MENU: {
    HOME: 'Inicio',
    LANGUAGE: 'Idioma',
    BILLING: 'Facturación',
    ACCOUNT: 'Cuenta',
    PERSONAL: 'Personal',
    ACADEMY: 'Academia',
    LEADERBOARD: 'Clasificación',
    FAQ: 'Preguntas Frecuentes',
    CHAT: 'Chat',
    PROMOTIONS: 'Promociones',
    LOGOUT: 'Cerrar sesión',
    FREE_TRIAL: 'Prueba Gratuita',
    AFFILIATE: 'Afiliados'
  },
  HOME: {
    BANNER: {
      TITLE: 'Tu Habilidad. Gran Beneficio',
      DESC: 'Domina tus habilidades de trading para obtener una cuenta de hasta $200,000 y hasta el 80% de tus beneficios simulados. Sin necesidad de capital propio. Opera con nuestros fondos.',
      TRADERS: 'Traders',
      REVIEWS: 'Reseñas',
      ACHIEVABLE: 'Alcanzables',
      PROFIT_TARGET: 'Objetivos de Beneficio',
      HIGH_SUCCESS: 'Alta tasa de éxito',
      UP_TO: 'Hasta',
      SIMULATED_FUNDS: 'Fondos Simulados',
      START_FROM: 'Comienza desde solo',
      START_FROM_ONLY: 'Comienza desde solo $19.8',
      VEBSON_LTD: 'Vebson Ltd',
      REVIEWS70_GREAT: 'Reseñas70 Excelentes',
      JOIN_TRADERS_COUNT: 'Únete a más de 100,000 Traders',
      NORMAL_TEXT: 'Tu Habilidad',
      BOLD_TEXT: ', Gran Beneficio',
      SUBTITLE:
        'Financiamos a traders como tú para aprovechar tus habilidades y obtener grandes beneficios',
      AFFILIATE: {
        TITLE: 'Únete al Plan de Afiliados',
        SUBTITLE: 'Gana hasta el 20%',
        LEARN_MORE_BTN: 'Aprende más'
      },
      FREE_2000: {
        TITLE_LINE1: 'Obtén un desafío de cuenta de $2000',
        TITLE_LINE2: 'gratuito',
        SUBTITLE: 'Paga solo si tienes éxito',
        CLAIM_NOW_BTN: 'Reclamar Ahora'
      },
      BUY1GET1: {
        TITLE_PART1: 'Compra 1',
        TITLE_PART2: 'Recibe 1 Gratis',
        SUBTITLE_LINE1: 'Disponible para desafíos de $2K a $50K',
        SUBTITLE_LINE2: '12 de mayo – 11 de junio',
        GET_IT_BTN: 'Obtener'
      },
      SERVICE: {
        TITLE: 'Contacta con tu Gestor de Cuenta para obtener una Cuenta Gratuita de $500',
        BUTTON: 'Contactar al Gestor de Cuenta'
      }
    },
    ACCOUNTSIZE: {
      TITLE: 'Elige tu Tamaño de Cuenta',
      CHALLENGE2: 'Desafío de 2 Fases',
      CHALLENGE2_TITLE: 'Proceso de Evaluación de 2 pasos',
      CHALLENGE1: 'Desafío de 1 Fase',
      CHALLENGE1_TITLE: 'Proceso de Evaluación de 1 paso',
      FREE: 'Prueba Gratuita',
      FREE_TITLE: 'Una versión abreviada de un Desafío',
      DESC2:
        'Diseñamos un Proceso de Evaluación de 2 pasos basado en ciertos Objetivos de Trading. Estos incluyen – Objetivo de Beneficio, Pérdida Diaria Máxima, Pérdida Máxima, Días mínimos de trading',
      DESC1:
        'El Desafío de 1 Fase es un modelo directo diseñado para ayudar a los traders a lograr el estatus de cuenta financiada con reglas claras y obstáculos mínimos. Este programa enfatiza la disciplina y la consistencia, proporcionando a los traders las herramientas para tener éxito.',
      DESC_FREE:
        'Ofrecemos una cuenta de Prueba Gratuita, que es una versión abreviada de un Desafío. El propósito de la Prueba Gratuita es servir a nuestros nuevos clientes para que vean cómo funciona y evalúen sus habilidades de trading para ver si tienen lo necesario para pasar un Desafío y Verificación.',
      START: 'Comenzar',
      CHALLENGE_NOW: 'Desafío Ahora',
      STEP: 'Paso',
      FINAL: 'Final',
      TRADING_CONDITION: 'Condiciones de trading',
      CHALLENGE: 'Desafío',
      TOAST: 'La funcionalidad todavía se está mejorando',
      CHAT: 'Chat en Vivo',
      CHOOSE_YOUR_ACCOUNT_SIZE: 'Elige tu Tamaño de Cuenta',
      INSTANT: 'Instantáneo',
      ONE_STEP: '1 Paso',
      TWO_STEP: '2 Paso',
      ONE_PHASE: 'Una Fase',
      TWO_PHASE: 'Dos Fases',
      VBS_BASIC: 'V Basic',
      VBS_PRO: 'V Pro',
      LEVERAGE_1_100: 'Apalancamiento 1:100',
      LEVERAGE_1_30: 'Apalancamiento 1:30',
      OVERNIGHT_WEEKEND: 'Durante la noche y fin de semana',
      DURING_NEWS_RELEASES: 'Durante los lanzamientos de noticias',
      CHALLENGE_PHASE: 'Fase de Desafío',
      EVALUATION_PHASE: 'Fase de Evaluación',
      PROP_TRADER: 'Trader Prop',
      FEES: 'Tarifas',
      PROFIT_TARGET: 'Objetivo de Beneficio',
      MAX_DAILY_LOSS: 'Pérdida Diaria Máxima',
      MAX_TOTAL_LOSS: 'Pérdida Total Máxima',
      MIN_TRADING_DAYS: 'Días Mínimos de Trading',
      CONSISTENCY_REWARDS: 'Recompensas de Consistencia',
      REWARD_CYCLES: 'Ciclos de Recompensa',
      TOTAL_PERIOD: 'Período Total',
      START_CHALLENGE: 'Iniciar Desafío',
      BUY_CHALLENGE: 'Comprar Desafío',
      FOR_ACCOUNT: 'para cuenta de {balance}',
      BUY_ONE_GET_ONE_FREE: 'Compra 1 y Llévate 1 Gratis',
      AVAILABLE_COUPON: 'Cupón disponible'
    },
    GLOBAL_EARNINGS: {
      TITLE: 'Ganancias de Traders a Nivel Mundial',
      PAYOUT_CERTIFICATE: 'Certificado de Pago',
      TRADER_INFO: 'Información del Trader',
      TRADER_NAME: 'Nombre del Trader',
      TRADER_COUNTRY: 'País del Trader'
    },
    WHY_CHOOSE_US: {
      TITLE: '¿Por qué elegir Vebson?',
      TRUSTPILOT: 'Trustpilot',
      CUMULATIVE_REVENUE: 'Ingresos Acumulados',
      TOP_EARNING_TRADER: 'Trader con Mayores Ganancias',
      VEBSON_USERS: 'Usuarios de V Prop Trader',
      COUNTRIES_WORLDWIDE: 'Países en Todo el Mundo',
      HIGH_SUCCESS_RATE: 'Alta tasa de éxito'
    },
    TRADER_TESTIMONIALS: {
      TITLE: 'Lo que dicen nuestros Traders',
      PAYOUT: 'Pago: ${amount}'
    },
    COMMUNITY_REVIEWS: {
      TITLE: 'Escucha a nuestra comunidad',
      TRUSTPILOT: 'Trustpilot',
      RATING_SCORE: '{score}/5 {count} Reseñas',
      RATING: 'Reseña { rating } / 5 basada en',
      READ_MORE: 'Leer más',
      READ_LESS: 'Leer menos'
    },
    CONTACT: {
      TITLE: 'Contáctenos',
      REGISTERED_ADDRESS: 'Dirección Registrada',
      COMPANY_NAME: 'Nombre de la Compañía'
    },
    TERMS: {
      PLEASE_CHECK: 'Por favor verifique',
      TERMS_OF_USE: 'Términos de Uso',
      FOR_DETAILED_INFO: 'para información detallada',
      TITLE: 'Términos de Uso en un Entorno Totalmente Simulado',
      instantMessageTitle1: "1. It's All About Discipline And Consistency.",
      instantMessageContent1:
        "No need to rush, you don't build a life in a day. There is plenty of time to pass the evaluation successfully, being dynamic is crucial.<br/>",

      instantMessageTitle2: '2. Trading Behaviour and Rules',
      instantMessageContent2: `We offer an Instant Account that gives you direct access to become a Prop Trader.<br/><br/>In the event of a breach of any of the rules referred to in this section, all positions on the platform shall be closed immediately, the Customer's Account will be closed and the right to any reward will be revoked.<br/><br/>   
       2.1. 3% Maximum Daily Loss Limit<br/>
    This rule can also be called “trader’s daily stop-loss”. According to our rules, this is set as 3% from the initial account balance. The rule says that at any moment of the day [CE(S)T = Central European (Summer) Time], the result of all closed positions in sum with the currently open floating P/Ls (profits/losses) must not hit the determined daily loss limit. The counting formula:
    <br/>
    Current daily loss = results of closed positions of this day + result of open positions.
    <br/><br/>
    2.2. 5% Maximum Trailing Loss Limit<br/>
    This rule can also be called “account stop-loss”. The equity of the trading account must not, at any moment during the account duration, decline below 95% of the initial account balance. For a V Prop Trader Challenge with a balance of $100,000, it means that the account lowest possible equity can be $95,000. Again, this is a sum of both closed and open positions (account equity, not balance). The logic of the calculation is the same as with the Maximum Daily Loss; the only difference is that it’s not limited to one day but the entire duration of the testing period. The limit is inclusive of commissions and swaps. 5% of the initial account balance gives trader enough space to prove that his/her account is suitable for the investment. It is a buffer that should keep the trader in the game even if there were some initial losses. The investor has an assurance that the trader’s account cannot decline below 95% of its value under any circumstance.
    <br/><br/>
    2.3. Weekend Holding and News Trading on the Zero Master account<br/>
    You are not allowed to hold trades during news and over the weekend on the Zero Master account. A position cannot be held or opened 10 minutes before and after a high-impact news event (20 minutes total) on the affected currency. An open trade in this window on the affected currency or holding a position over the weekend will result in a violation of the account. We use FXStreet as our news calendar source.
    <br/><br/>
    2.4. Trading Strategy<br/>
    Trade the way you want. Use an "EA", trade lot sizes as big as the leverage and rules allow for as long as it is not: Gap trading, high frequency trading, server spamming, latency arbitrage, toxic trading flow, hedging, long short arbitrage, reverse arbitrage, tick scalping, server execution, opposite account trading, which are all prohibited. Also, copy trading or account management by a third-party vendor is prohibited. Such activities with Funding Pips will result in account termination. Keep in mind that using a third-party Expert Advisor is allowed as long as it is a trade or risk manager. Using any other third-party Expert Advisor is not allowed. This will lead to a denial of the evaluation or reward and closure of the account.
    <br/><br/>
    2.5. 15% Consistency Score<br/>
    You need to meet the 15% consistency score on the Master account to request a reward. If you do not meet the 15% consistency score, you can continue trading until you meet the consistency score. This means that the biggest winning day can not exceed 15% of the profits.
    <br/><br/>
    2.6. Maximum 1% Risk Limit<br/>
    The 1% maximum risk limit rule means that your floating profit and loss (PnL) must not exceed -1% of the account size. If your floating PnL drops below -1%, the account will be closed.
    <br/><br/>
    2.7. 7 Minimum Profitable Days<br/>
    You must achieve at least 7 minimum profitable days by the end of each 30-day period. The first 30-day period begins on the day of your first trade. A minimum profitable day is only counted if the day’s profit is at least 0.25% of the account balance. The 30-day period resets either at the end of each cycle or upon the processing of a reward. Failure to meet this requirement by the end of any 30-day period will result in a rule violation.
    <br/><br/>
    Remember! YOUR IDEAS, OUR RISK. YOU CANNOT CHEAT YOUR WAY IN.`,

      instantMessageTitle3: '3. Account Credentials',
      instantMessageContent3:
        'Once the evaluation program is purchased the trader will receive the login credentials immediately, changing the account credentials is prohibited under any circumstances, if a trader changes the credentials the account will be suspended. V Prop Trader is constantly looking for skillful traders to grow with over the long run, it is crucial to be the trader, YOUR IDEAS OUR RISK. A trader cannot use signal bots, trade management services, or trade copiers. V Prop Trader is constantly monitoring the activities of traders, and a breach of any rule will result in account suspension.<br/><br/>',

      instantMessageTitle4: '4. Rewards',
      instantMessageContent4:
        '4.1. Bi-Weekly Reward + 95% Reward Split<br/><br/>A trader is eligible to request a reward after 14 days from the first executed trade on the Funded account, with a 95% reward split, provided the following criteria are met:<br/><br/>4.1.1. 15% Consistency score<br/>A 15% consistency score is achieved, as outlined in rule 2.5.<br/><br/>4.1.2. 3% Safety Cushion<br/>The first 3% profit generated on the Instant account can not be requested as a reward and acts as a safety cushion to protect your account from hitting the 3% daily loss limit by requesting a reward.<br/><br/>4.1.3. Biggest Loss Cannot Exceed Biggest Win<br/>The biggest loss on the account must not exceed the biggest win. If this condition is not met, you must continue trading until the biggest loss no longer exceeds the biggest win.<br/>',

      instantMessageTitle5: '5. Refunds',
      instantMessageContent5: 'The evaluation fee is non-refundable.<br/>',

      instantMessageTitle6: '6. IP Address',
      instantMessageContent6:
        'You are free to travel and access your Prop Trader account from anywhere. Using the same IP address is not a necessity. However, for the integrity of our platform, we do monitor IP activity to ensure that any changes follow a consistent and realistic pattern.<br/><br/>If our Team detects an unrealistic change in your IP activity, they may reach out to you for verification purposes. In such cases, you may be asked to provide supporting documentation to confirm your location. Acceptable forms of proof may include<br/><br/>A plane ticket or boarding pass indicating your travel details.<br/>A passport stamp showing entry into the new region.<br/>A live video demonstrating your presence at the new location.<br/>This verification process is designed to safeguard your account and ensure that only authorized individuals have access.',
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
    }
  },
  TRADING_CONDITION: {
    VEBSON_PROP_CHALLENGE: 'Desafío de Trader Prop',
    TRADING_CONDITION: 'Condiciones de Trading',
    ACCOUNT_BALANCE: 'Saldo de Cuenta (USD)',
    STEP_01: 'Paso 01',
    STEP_02: 'Paso 02',
    STEP_03: 'Paso 03',
    FEES: 'Tarifas',
    PROFIT_TARGET: 'Objetivo de Beneficio',
    MAX_DAILY_LOSS: 'Pérdida Diaria Máxima {percent}',
    MAX_TOTAL_LOSS: 'Pérdida Total Máxima {percent}',
    MIN_TRADING_DAYS: 'Días Mínimos de Trading',
    TOTAL_TRADING_PERIOD: 'Período Total de Trading',
    CHALLENGE: 'Desafío'
  },
  STEP: {
    TITLE: 'Cómo funciona el Desafío de Trader Prop',
    DESC: 'Supere con éxito la Fase de Desafío y la Fase de Evaluación para convertirse en un Trader Prop.',
    DESC_PHASE_ONE: 'Supere con éxito la Fase de Desafío para convertirse en un Trader Prop.',
    STEP: 'Paso 0',
    STEP_01: {
      PROFIT_TARGET: 'Objetivo de beneficio {percent}',
      MAX_LOSS: 'Pérdida Máxima {percent}',
      MAX_DAILY_LOSS: 'Pérdida Diaria Máxima {percent}',
      MIN_TRADING_DAYS: 'Días mínimos de trading {days}'
    },
    STEP_02: {
      PROFIT_TARGET: 'Objetivo de beneficio {percent}',
      MAX_LOSS: 'Pérdida Máxima {percent}',
      MAX_DAILY_LOSS: 'Pérdida Diaria Máxima {percent}',
      MIN_TRADING_DAYS: 'Días mínimos de trading {days}'
    },
    STEP_03: {
      PROFIT_TARGET: 'Sin objetivo de beneficio',
      MAX_LOSS: 'Pérdida Máxima {percent}',
      MAX_DAILY_LOSS: 'Pérdida Diaria Máxima {percent}',
      MIN_TRADING_DAYS: 'Obtener reembolso'
    },
    CHALLENGE_PHASE: 'Fase de Desafío',
    CHALLENGE_PHASE_DESC:
      'El Desafío Vebson está diseñado para educar a los traders y ayudarles a dominar hábitos de trading efectivos. Los participantes muestran sus habilidades adhiriéndose a nuestros Objetivos de Trading, que se basan en principios esenciales de gestión de riesgos. Al completar con éxito el Desafío Vebson, los traders avanzan a la fase de evaluación.',
    EVALUATION_PHASE: 'Fase de Evaluación',
    EVALUATION_PHASE_DESC:
      'La etapa de evaluación confirma las habilidades que los traders mostraron durante el Desafío Vebson. En esta fase, los Objetivos de Trading se simplifican, con el Objetivo de Beneficio reducido a la mitad, mientras que las Reglas de Pérdida Máxima permanecen sin cambios. Al completar con éxito, los traders son reconocidos como Traders Prop.',
    BECOME_PROP_TRADER: 'Convertirse en un Trader Prop',
    BECOME_PROP_TRADER_DESC:
      'Al completar con éxito ambas fases, los traders demuestran su dominio del trading. Como Trader Prop, se les concede acceso a una cuenta de trading financiada, permitiéndoles operar y obtener beneficios. Además, los Traders Prop son elegibles para un reembolso de la tarifa pagada durante la fase de Desafío.',
    BECOME_PROP_TRADER_DESC_PHASE_ONE:
      'Al completar con éxito la fase de desafío, los traders demuestran su dominio del trading. Como Trader Prop, se les concede acceso a una cuenta de trading financiada, permitiéndoles operar y obtener beneficios. Además, los Traders Prop son elegibles para un reembolso de la tarifa pagada durante la fase de Desafío.',
    CHALLENGE: 'Desafío'
  },
  // 正尝试唤起app，请稍等
  LOADINGSTR: 'Estamos intentando activar la aplicación. Por favor, espere un momento.',
  ORIGIN_IFRAME: {
    PAY: 'pagar',
    DEPOSIT: 'depósito',
    CANCEL: 'Cancelar',
    CONFIRM_BTN: 'Confirmar',
    CONFIRM: {
      [BACK_ORIGIN_IFRAME_KEYS.PAY]:
        'Una vez que complete con éxito el desafío y obtenga beneficios, puede recibir el 80% de sus beneficios de trading más un reembolso completo de su tarifa de desafío.\n ¿Está seguro de que desea renunciar a esta oportunidad?'
    }
  },
  CONTINUE_DIALOG: {
    TITLE: '80% de sus beneficios de trading',
    MESSAGE:
      'Una vez que complete con éxito el desafío y obtenga beneficios, puede recibir el 80% de sus beneficios de trading más un reembolso completo de su tarifa de desafío.',
    QUESTION: '¿Está seguro de que desea renunciar a esta oportunidad?',
    CONTINUE: 'Continuar',
    LEAVE: 'Salir'
  },
  MESSAGES: {
    SUCCESS: {
      LANGUAGE_CHANGED: 'Idioma cambiado con éxito',
      UPDATE_SUCCESSFUL: '¡Actualización exitosa!'
    },
    LOADING: {
      CHANGING_LANGUAGE: 'Cambiando idioma...',
      UPDATING: 'Actualizando...'
    },
    UPDATE: {
      TITLE: 'Actualización Disponible',
      MESSAGE: '¿Hay una nueva versión disponible. ¿Desea actualizar ahora?',
      UPDATE_NOW: 'Actualizar Ahora',
      LATER: 'Más tarde',
      LATER_HINT: 'Puede reiniciar la aplicación para actualizar en cualquier momento'
    }
  },
  HOME_BANNER: {
    COMPANY_NAME: 'Trader Prop',
    RATING: '4.8',
    PLATFORM: 'Trustpilot',
    TRADERS_COUNT: '+100,000 Traders',
    PROFIT_TARGETS: {
      VALUE: '5-10%',
      LABEL: 'Objetivos de Beneficio'
    },
    SUCCESS_RATE: {
      VALUE: '80%',
      LABEL: 'Alta tasa de éxito'
    },
    SIMULATED_FUNDS: {
      PREFIX: 'hasta',
      VALUE: '$200,000',
      LABEL: 'Fondos Simulados'
    },
    EASY_ACCESS: {
      VALUE_LINE1: 'Acceso',
      VALUE_LINE2: 'Fácil',
      LABEL_LINE1: 'Desde solo',
      LABEL_LINE2: '$19.80'
    }
  },
  ACCOUNT_PRICE: {
    STEP: {
      STEP_01: 'Paso 01',
      STEP_02: 'Paso 02',
      STEP_03: 'Paso 03'
    },
    PHASES: {
      CHALLENGE: 'Fase de Desafío',
      EVALUATION: 'Fase de Evaluación',
      BECOME_TRADER: 'Convertirse en Trader Prop'
    },
    VALUES: {
      FREE: 'Gratis',
      REFUNDABLE: 'Reembolsable',
      UNLIMITED: 'Ilimitado',
      NOT_APPLICABLE: '-',
      BI_WEEKLY: 'Cada dos semanas {percent}'
    },
    TITLES: {
      FEES: 'Tarifas',
      PROFIT_TARGET: 'Objetivo de Beneficio',
      MAX_DAILY_LOSS: 'Pérdida Diaria Máxima',
      MAX_TOTAL_LOSS: 'Pérdida Total Máxima',
      MIN_TRADING_DAYS: 'Días Mínimos de Trading',
      TRADING_PERIOD: 'Período Total de Trading',
      MAXIMUM_DAILY_LOSS: 'Pérdida Diaria Máxima',
      MAXIMUM_TOTAL_LOSS: 'Pérdida Total Máxima',
      MINIMUM_TRADING_DAYS: 'Días Mínimos de Trading',
      CONSISTENCY_REWARDS: 'Recompensas de Consistencia',
      REWARD_CYCLES: 'Ciclos de Recompensa'
    },
    TAGS: {
      BUY_ONE_GET_ONE_FREE: 'Compra uno y llévate otro gratis'
    }
  },
  AD_DIALOG: {
    FIRST1000: {
      TITLE: '¡Solo nuevos usuarios!',
      LUCKY_TITLE: '¡Qué suerte!',
      DESC: 'La cuenta financiada de $1,000 ahora está disponible por solo',
      CURRENT_PRICE: '$ 2.99',
      ORIGINAL_PRICE: '$28.00',
      BUTTON: 'Desafiar ahora',
      NOTE: 'Limitado a un solo uso',
      FREE: 'Gratis'
    },
    FIRST2000: {
      DESC: 'El Desafío de $2,000 ahora está disponible por solo $19.8',
      NOTE: 'Solo la primera compra del Desafío de $2000 de Vebson es elegible',
      BUTTON: 'Comenzar ahora'
    },
    FREE_TRIAL: {
      TITLE: 'Disfruta de tu cuenta de prueba gratuita',
      SUBTITLE: 'obtén un cupón de',
      DISCOUNT: '20% de descuento',
      COUPON_OFF: 'de descuento',
      BUTTON: 'Comenzar ahora'
    },
    BUY_ONE_GET_ONE: {
      TITLE: 'Compra uno y llévate otro',
      SUBTITLE_1: 'Desafío Prop Gratuito de',
      SUBTITLE_UP_TO: 'hasta',
      SUBTITLE_2: 'para regalar',
      AMOUNT: '$10,000',
      BUTTON: 'Comenzar ahora'
    },
    FREE_1000: {
      BUTTON: 'Desafiar Ahora'
    },
    RETRY_20_OFF: {
      TITLE: '¡Hola!',
      SUBTITLE_1: '¡No te desanimes!',
      SUBTITLE_2: 'Te estamos dando un',
      DISCOUNT: 'cupón de 20% de descuento',
      SUBTITLE_3: 'cupón',
      SUBTITLE_4: 'para intentarlo de nuevo',
      COUPON_NUMBER: '20',
      COUPON_PERCENT: '%',
      COUPON_OFF: 'descuento',
      COUPON_TIP:
        '*El período de validez es de 7 días. Solo aplicable a productos de $500 y superiores.',
      BUTTON: 'Usar Ahora'
    },
    WIN_20_OFF: {
      TITLE: '¡Felicidades!',
      SUBTITLE: 'Has ganado un cupón de 20% de descuento',
      COUPON_NUMBER: '20%',
      COUPON_OFF: 'descuento',
      BUTTON: 'Usar Ahora'
    },
    FREE_CHALLENGE: {
      TITLE: '¡Felicidades!',
      BUTTON: 'Comenzar ahora'
    },
    PROMOTIONS_OFF: {
      TITLE: 'MAYOR VENTA',
      PERCENT: '50%',
      OFF: 'Descuento',
      UP_TO: 'HASTA',
      DESC: 'Solo 100 plazas disponibles',
      BUTTON: 'Consíguelo Ahora',
      NOTE: 'La VENTA aplica a todos los desafíos'
    },
    COMBINED_COUPON: {
      TITLE: 'Hasta 50% de Descuento',
      NEW_USER_TAG: 'Solo Nuevos Usuarios',
      OFF: 'DESCUENTO',
      ACCOUNT_SIZE: 'Tamaño de Cuenta',
      USE_BTN: 'Usar',
      RECEIVE_BTN: 'Recibir Cupón'
    },
    PAY_LATER_ACCOUNT_GIVE: {
      TITLE: '¡Has sido seleccionado!',
      DESC: '¡Felicidades! Has ganado la oportunidad de obtener una [[highlight]]cuenta de desafío gratuita de {accountSize}[[/highlight]]. ¡Oferta por tiempo limitado! Paga solo después de completar con éxito el desafío.',
      BUTTON: 'Reclamar Ahora'
    },
    PAY_LATER_ACCOUNT_PAY: {
      DESC: '¡Tu primer paso en la cuenta de desafío de {accountSize} fue exitoso! [[highlight]]Solo un paso más para ganar tus recompensas.[[/highlight]] ¡Paga ahora para continuar el desafío!',
      BUTTON: 'Pagar Ahora'
    },
    HOME_POPUPS_DIALOG: {
      PROMOTIONS_TITLE: 'Promociones Emocionantes en Curso',
      PROMOTIONS_SUBTITLE:
        '¡Te hemos estado esperando! Echa un vistazo a todas las promociones exclusivas que están sucediendo abajo - ¡no te las pierdas, únete ahora!',
      GET_IT: '¡Consíguelo!',
      FIRST_1000: {
        TITLE: 'Comienza a Operar con Solo $6.99',
        DESC: '¡Oferta por tiempo limitado! ¡Obtén tu cuenta de desafío financiada hoy!'
      },
      FIRST_2000: {
        TITLE: '$ 19.8 = $ 2,000',
        DESC: 'La cuenta financiada de $2,000 ahora está disponible por solo $19.8'
      },
      PAY_LATER_ACCOUNT_GIVE: {
        TITLE: '¡Aprueba Primero, Paga Después!',
        DESC_SIMPLE: '¡Obtén una Cuenta de Desafío Gratuita de $2000 - Paga Solo Si Tienes Éxito!'
      },
      PAY_LATER_ACCOUNT_PAY: {
        TITLE: '¡Paso 1 Completado!',
        DESC_SIMPLE:
          'Paga ahora para desbloquear el paso 2 y continuar tu desafío de ${accountSize}'
      },
      FREE_FUNDED_ACCOUNT: {
        TITLE: '¡Cuenta Financiada Gratuita Aquí!',
        DESC: '3 Veces al Día, Primero en Llegar, Primero en Ser Servido'
      },
      COMBINED_COUPON: {
        TITLE: 'Hasta 50% de Descuento',
        DESC: '¡Los nuevos usuarios obtienen 3 vales exclusivos: 50%, 40% y 30% de descuento!'
      }
    },
    RETENTION_DIALOG: {
      TITLE: '¿No estás satisfecho con las promociones actuales?',
      SUBTITLE: '¡No te preocupes, echa un vistazo a otras actividades en curso!',
      LEAVE: 'Salir'
    }
  },
  // TabBar相关文本
  TABBAR: {
    NAVIGATION: 'Navegación',
    HOME: 'Inicio',
    ACCOUNT: 'Cuenta',
    CHAT: 'Chat',
    FAQ: 'FAQ',
    PROMOTIONS: 'Promociones'
  },
  PAYOUT_RESULT: {
    PROCESSING: {
      STATUS: 'Procesando',
      DESCRIPTION:
        'El pago está siendo procesado, el tiempo estimado de espera es [[highlight]]{count}s[[/highlight]]',
      TIP: 'También puede ver el estado del pago en la página de pedidos.',
      PROCEED_BTN: 'Continuar Ahora'
    },
    COMPLETED: {
      STATUS: 'Pago Completado',
      DESCRIPTION: `¡Felicidades! El pago se ha realizado con éxito. Será redirigido automáticamente en [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Continuar Ahora'
    },
    FAILED: {
      STATUS: 'Pago Fallido',
      DESCRIPTION: `Lamentablemente, su pago falló. Por favor intente nuevamente. Será redirigido automáticamente en [[highlight]]{count}s[[/highlight]]`,
      PROCEED_BTN: 'Continuar Ahora'
    }
  },
  PAYOUT_DETAIL: {
    TITLE: 'Detalles',
    LOGIN: 'Inicio de sesión:',
    TYPE: 'Tipo',
    AMOUNT: 'Cantidad',
    STATE: 'Estado',
    CREATE_TIME: 'Fecha de creación:'
  },
  REGISTER: {
    INFO: 'Obtén un gran descuento, hasta 50% de descuento',
    COUNTRY_ANOTHER: 'Seleccionar otro país'
  },
  GUIDE: {
    STEP01_TITLE: 'Confiamos en Vebson'
  },
  FREE_ACCOUNT: {
    TITLE: 'CUENTA GRATUITA',
    ACCOUNT: 'CUENTA',
    TWO_STEP: '2 Pasos',
    VALID_DAYS: '30 días de validez',
    UP_TO: 'Máximo $50 retirables',
    ONE_WITHDRAWAL: 'Retiro único',
    END_UP: 'Finaliza',
    COUNTDOWN: 'Cuenta regresiva',
    GET_NOW: 'Obtener ahora',
    REMAINING: 'Restante',
    RADEEM_NOW: 'Canjear ahora',
    ACCOUNT_LABEL: 'Cuenta',
    NO_NEED_WAIT: 'No es necesario esperar',
    NO_WAIT_NOTE: 'No es necesario esperar el impulso de un amigo',
    INVITE_FRIENDS: 'Invitar amigos',
    FRIENDS_SUPPORT_LIST: 'Lista de apoyo de amigos',
    TIMEZONE: 'Hora de Dubai (GMT+4)',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Obtiene una [[account-balance]]${balance}[[/account-balance]] Cuenta Financiada [[create-time]]{date}[[/create-time]]',
    RECEIVED: 'Completado',
    NOT_STARTED: 'No iniciado',
    CLOSED: 'Cerrado',
    SOLD_OUT: 'Agotado',
    ONGOING: 'En curso',
    COMING: 'Próximamente',
    INVITE_TEXT:
      '¡Estoy recibiendo una Cuenta Financiada Gratuita ahora, ven y consíguela también!',
    SCAN_QR_CODE: '1. Escanea el código QR',
    DOWNLOAD_AND_GET: '2. Descarga y obtén la Cuenta Financiada Gratuita',
    SAVE_THIS_PICTURE: 'Guardar esta imagen',
    FREE_ACCOUNT_RECEIVED: 'Cuenta gratuita recibida',
    RESULT_DIALOG: {
      // Títulos de diálogo
      CONGRATULATIONS: 'Felicidades',
      PROMOT: 'Promoción',
      SORRY: 'Lo sentimos',
      FAILED: 'Fallido',

      // Textos descriptivos de diálogo
      SUCCESS_DESCRIPTION:
        '¡Has recibido una Cuenta Gratuita! ¡Revísala ahora!\n[[tip]]* Debes verificar la información de la cuenta dentro de 7 días, de lo contrario la oportunidad de desafío caducará.[[/tip]]',
      ALREADY_EXIST_DESCRIPTION:
        'Ya tienes una Cuenta Gratuita, úsala primero y luego obtén otra nueva',
      SOLD_OUT_DESCRIPTION:
        'La Cuenta Gratuita está agotada ahora. ¡Puedes obtener una cuenta al instante con la ayuda de tus amigos!',
      FAIL_DESCRIPTION:
        'No se pudo obtener la Cuenta Gratuita. Por favor, inténtalo de nuevo más tarde.',

      // Textos de botones
      CHECK_IT_NOW: 'Revisar ahora',
      CHALLENGE_NOW: 'Desafiar ahora',
      INVITE_FRIEND: 'Invitar amigo',
      LATER: 'Más tarde'
    },
    // Estados de invitación de usuario
    INVITE_USER_STATE: {
      WAITING_FOR_KYC: 'Esperando verificación KYC',
      SUPPORT_SUCCESSFULLY: 'Apoyo exitoso'
    },
    // Textos de cuestionario para cuenta gratuita
    FREE_ACCOUNT_QUIZ: {
      VALID_DURATION: '1. ¿Cuánto tiempo dura el período de validez de la cuenta gratuita?',
      MAX_WITHDRAWALS: '2. ¿Cuántas veces puedes retirar de esta cuenta gratuita?',
      MAX_PAYOUT: '3. ¿Cuánto beneficio máximo puedes retirar de la cuenta gratuita?',
      DAYS: '{number} días',
      TIMES: '{number} veces',
      ERROR_MESSAGE: 'Respuesta incorrecta',
      VIEW_MT5_INFO: 'Verificar información de inicio de sesión de MT5'
    }
  },
  PAY_LATER: {
    TITLE: 'Desafío primero, pago después',
    ACCOUNT: 'Cuenta',
    TWO_STEP: 'Desafío de 2 pasos',
    VALID_DAYS: '30 días de validez',
    CLAIM_FOR_FREE: 'Reclamar gratis',
    COMPLETE_STEP: 'Completa el primer paso, luego paga para continuar',
    COMPLETE_STEP_TIP:
      'Después de la compra, simplemente completa el desafío del paso 2 para ganar las recompensas de tu cuenta de desafío de {accountSize}.',
    TIMEZONE: 'Hora de Dubai (GMT+4)',
    CLAIM_TIME: 'Tiempo de reclamo',
    CLAIM_NOW: 'Reclamar ahora',
    CLAIM: 'Reclamar',
    NOT_STARTED: 'No iniciado',
    CLOSED: 'Cerrado',
    COMING_SOON: 'Próximamente',
    RECEIVED: 'Completado',
    LIMITED_ACCOUNTS: '¡Cuentas limitadas restantes, reclama ahora!',
    EVENT_NOT_STARTED_YET:
      'El evento aún no ha comenzado, y temporalmente no está disponible para reclamar.',
    EVENT_EXISTS:
      'Ya has reclamado el desafío {accountSize} primero, paga después de la cuenta y no puedes reclamarlo nuevamente.',
    LOG_TEXT:
      '[[user-name]]{username}[[/user-name]] Obtiene una [[account-balance]]{balance}[[/account-balance]] Cuenta Financiada',
    RESULT_DIALOG: {
      SUCCESS_DESCRIPTION:
        '¡Has recibido una Cuenta Gratuita! ¡Revísala ahora!\n[[tip]]* Debes verificar la información de la cuenta dentro de 7 días, de lo contrario la oportunidad de desafío caducará.[[/tip]]',
      FAIL_DESCRIPTION: 'No se pudo reclamar la cuenta. Por favor, inténtalo de nuevo más tarde.',
      EXISTS_DESCRIPTION:
        'Ya [[highlight]]tienes una cuenta de desafío de {accountSize}[[/highlight]] con la promoción "desafío primero, pago después". Por favor, completa el desafío antes de reclamar otro.',
      SOLD_OUT_DESCRIPTION: 'Todas las cuentas han sido reclamadas. Por favor, vuelve más tarde.',
      TRY_AGAIN: 'Intentar de nuevo',
      CLOSE: 'Cerrar',
      CONGRATULATIONS: 'Felicidades',
      SORRY: 'Lo sentimos',
      FAILED: 'Fallido',
      CHECK_IT_NOW: 'Revisar ahora',
      CHALLENGE_NOW: 'Desafiar ahora',
      LATER: 'Más tarde'
    },
    PAY_LATER_CONTINUE_DIALOG: {
      TITLE: '¿Estás seguro de que quieres abandonar?',
      DESCRIPTION:
        'Ya has completado el primer paso del desafío. Después de la compra, solo necesitas completar un paso más para ganar las recompensas de tu cuenta de desafío de [[highlight]]{amount} y recibir un reembolso del 100%[[/highlight]].',
      CONTINUE: 'Continuar',
      LEAVE: 'Salir'
    },
    PAY_NOW_DIALOG: {
      TITLE: 'Felicidades',
      DESCRIPTION:
        '¡Felicidades por completar el primer paso del desafío! Completa un paso más para ganar las recompensas de tu cuenta de desafío de [[highlight]]{amount} y recibir un reembolso del 100%[[/highlight]].\n¡Apresúrate y compra la cuenta para continuar el desafío!',
      BUY_NOW: 'Comprar ahora'
    }
  },
  // 证书相关文本
  CERTIFICATE: {
    DIALOG: {
      SAVE_THIS_PICTURE: 'Guardar esta imagen',
      PASSED: 'APROBADO',
      VERIFICATION: 'VERIFICACIÓN',
      CEO: 'CEO',
      PHASE: {
        STEP1: {
          PRESENTED_TO: 'Orgullosamente presentado a:',
          DESCRIPTION:
            'ha completado con éxito y aprobado la Fase de Desafío de Trading Prop de Vebson',
          RECOGNITION:
            'En reconocimiento al rendimiento excepcional, disciplina y competencia en trading demostrados durante el desafío, {userName} ha ganado la oportunidad de avanzar a la Fase de Evaluación del Prop Trade de Vebson.',
          WELCOME:
            'Le damos la bienvenida a la Comunidad de Trader Prop de Vebson y esperamos su continuo éxito.'
        },
        STEP2: {
          PRESENTED_TO: 'Orgullosamente presentado a:',
          DESCRIPTION:
            'ha completado con éxito y aprobado la Fase de Evaluación de Trading Prop de Vebson',
          RECOGNITION:
            'En reconocimiento al rendimiento excepcional, disciplina y competencia en trading demostrados durante el desafío, {userName} ha ganado la oportunidad de operar con el capital financiado de Vebson como Trader Prop Verificado.',
          WELCOME:
            'Le damos la bienvenida a la Comunidad de Trader Prop de Vebson y esperamos su continuo éxito.'
        }
      },
      LABELS: {
        ACCOUNT_AMOUNT: 'Tamaño de Cuenta Otorgada',
        DATE: 'Fecha de Finalización'
      }
    },
    // 新增证书页面使用的文本
    STEP1: {
      DESCRIPTION:
        'ha completado con éxito y aprobado la [[highlight]]Fase de Desafío de Trading Prop de Vebson[[/highlight]]',
      RECOGNITION:
        'En reconocimiento al rendimiento excepcional, disciplina y competencia en trading demostrados durante el desafío, {userName} ha ganado la oportunidad de avanzar a la Fase de Evaluación del Prop Trade de Vebson.',
      WELCOME:
        'Le damos la bienvenida a la Comunidad de Trader Prop de Vebson y esperamos su continuo éxito.'
    },
    STEP2: {
      DESCRIPTION:
        'ha completado con éxito y aprobado la [[highlight]]Fase de Evaluación de Trading Prop de Vebson[[/highlight]]',
      RECOGNITION:
        'En reconocimiento al rendimiento excepcional, disciplina y competencia en trading demostrados durante el desafío, {userName} ha ganado la oportunidad de operar con el capital financiado de Vebson como Trader Prop Verificado.',
      WELCOME:
        'Le damos la bienvenida a la Comunidad de Trader Prop de Vebson y esperamos su continuo éxito.'
    },
    LABELS: {
      ACCOUNT_AMOUNT: 'Tamaño de Cuenta Otorgada',
      DATE: 'Fecha de Finalización'
    },
    ERRORS: {
      NOT_AVAILABLE: 'Aún no has obtenido este certificado',
      LOGIN_REQUIRED: 'Se requiere información de inicio de sesión',
      FETCH_FAILED: 'Error al obtener los datos del certificado'
    }
  },
  // Affiliate翻译
  AFFILIATE: {
    TITLE: 'Afiliados',
    PROMOT: {
      TITLE: 'Promocionar',
      FINISH_KYC_FIRST: '¡Por favor, complete su KYC primero!',
      GO_TO_KYC: 'Ir a KYC',
      KYC_UNDER_REVIEW:
        'Su información de KYC está actualmente en revisión. Por favor, espere pacientemente o contacte al servicio al cliente.',
      OK: 'Aceptar',
      WITHDRAW_SUCCESSFULLY: '¡Transferencia Exitosa!\n¡Vaya a su billetera para retirar!',
      GO_TO_MY_WALLET: 'Ir a mi billetera'
    },
    COMMISSION_LEVEL: {
      PLATINUM: 'Platino',
      GOLD: 'Oro',
      SILVER: 'Plata',
      BRONZE: 'Bronce'
    },
    UNAPPLIED: {
      TITLE: 'Afiliado de Trader Prop de Vebson',
      DESCRIPTION:
        'Gane comisiones al referir amigos a nuestra plataforma de trading. ¡Cuanto más operen, más gana usted!',
      COMMISSION_STRUCTURE: 'Estructura de Comisiones',
      EARN_UP_TO:
        '¡Gane hasta un 20% de comisión pagada por cada uno de sus esfuerzos de referencia!',
      COMMISSION: 'Comisión',
      FIRST_PURCHASE: 'Primera Compra',
      SECOND_PURCHASE: 'Segunda Compra',
      TEAM_BONUS: 'Bonus de Equipo',
      REQUIRED_REVENUE: 'Ingresos Requeridos',
      BECOME_AFFILIATE: 'Convertirse en Afiliado',
      VERIFY_FIRST: 'Por favor, complete la verificación primero para convertirse en afiliado',
      APPLY_SUCCESS: '¡Solicitud exitosa!'
    },
    APPLIED: {
      WITHDRAWABLE_COMMISSION: 'Comisión Retirable',
      WITHDRAW_TO_WALLET: 'Retirar a Billetera',
      COMMISSION_LEVEL: 'Nivel de Comisión',
      INVITE: 'Invitar',
      REFERRAL_LINKS: 'Enlaces de Referencia',
      QR_CODE: 'Código QR',
      POSTER: 'Póster',
      DATE: 'Fecha',
      START_DATE: 'Fecha de Inicio',
      END_DATE: 'Fecha de Fin',
      ACCOUNT: 'Cuenta',
      SEARCH: 'Buscar',
      SALES_QUANTITY: 'Cantidad de Ventas',
      SALES_AMOUNT: 'Monto de Ventas',
      COMMISSION_DETAILS: 'Detalles de Comisión',
      DETAILS: 'Detalles',
      BILL_PRODUCT: 'Producto de Facturación',
      BILL_AMOUNT: 'Monto de Facturación',
      COMMISSION_RATE: 'Tasa de Comisión',
      COMMISSION: 'Comisión',
      COMMISSION_WITHDRAWAL_HISTORY: 'Historial de Retiros de Comisión',
      WITHDRAW_AMOUNT: 'Monto de Retiro',
      STATUS: 'Estado',
      SELECT_DATE: 'Seleccionar Fecha',
      SEARCHING: 'Buscando...',
      LINK_COPIED: 'Enlace copiado al portapapeles',
      WITHDRAW_SUCCESS: 'Retiro exitoso',
      STATUS_FAIL: 'Fallido',
      STATUS_SUCCESS: 'Exitoso',
      STATUS_PAYING: 'Pagando',
      STATUS_REVIEW: 'En Revisión',
      YOU_HAVE_REACHED_THIS_INCOME_LEVEL_THIS_MONTH:
        'Ha alcanzado este nivel de ingresos este mes y será ascendido a {level} el próximo mes',
      LEVEL_DETAIL: 'Detalle',
      COMMISSION_TYPE: 'Tipo de Comisión',
      COMMISSION_TYPE_DIRECT: 'Comisión de cliente directo',
      COMMISSION_TYPE_TEAM_BONUS: 'Bonus de Equipo'
    },
    TEAM_BONUS_INFO: {
      TITLE: 'Bonus de Equipo',
      DESCRIPTION: `<b>Según su nivel, recibirá un porcentaje diferente de bonus por gestión de equipo.</b>
      <br/>
      <br/>
      El método de cálculo para el bonus por gestión de equipo es el siguiente:
      </br>
      <b>Comisión mensual de su sub-agente directo × Su porcentaje de bonus por gestión de equipo.</b>
      <br/>
      <br/>
      Por ejemplo, si su nivel actual es <b>Platino</b>, su porcentaje de bonus por gestión de equipo es del 50%. Si su sub-agente gana <b>$1,000</b> en comisiones de ventas este mes, usted recibirá <b>$1,000 × 50% = $500</b>.
      <br/>
      <br/>
      Este bonus por gestión de equipo se <b>liquida en tiempo real</b>, lo que significa que cada vez que su sub-agente recibe una comisión de ventas, usted recibirá <b>automáticamente</b> el bonus por gestión de equipo correspondiente.`
    },
    DIALOG: {
      POSTER_TITLE: '¡Participe en el Desafío de Trader Prop y gane más beneficios!',
      SCAN_QR_CODE: 'Escanear código QR',
      DOWNLOAD_NOW: '¡Descargar Ahora!',
      DOWNLOAD: 'Descargar',
      DOWNLOAD_SUCCESS: 'Descarga exitosa'
    }
  },
  // 是否登录弹窗
  AUTH_LOGIN_DIALOG: {
    TIP: '<b>🎉Oferta especial de mayo — ¡Hasta 50% de descuento para nuevos usuarios!</b><br/>Regístrate o inicia sesión para continuar y desbloquear tus beneficios exclusivos.',
    LOGIN_BTN: 'Iniciar sesión',
    SIGN_IN_BTN: 'Registrarse'
  }
}

// 枚举文本映射
export const ENUMS = {
  ACCOUNT_TYPE: {
    DIGITAL_CURRENCY: 'Moneda digital',
    BANK_CARD: 'Tarjeta bancaria',
    PERFECT_MONEY: 'PerfectMoney'
  },
  BANK_STATE: {
    ENABLED: 'Habilitado',
    DISABLED: 'Deshabilitado'
  },
  CARD_TYPE: {
    ID_CARD: 'Tarjeta de Identidad',
    PASSPORT: 'Pasaporte'
  },
  GENDER: {
    MALE: 'Masculino',
    FEMALE: 'Femenino'
  },
  INFO_COMPLETE_PROGRESS: {
    PENDING_BASIC_INFO: 'Información Básica Pendiente',
    PENDING_KYC: 'KYC Pendiente',
    REVIEWING: 'En Revisión',
    COMPLETED: 'Completado'
  },
  ACCOUNT_TASK_STATE: {
    ONGOING: 'En Curso',
    FAILED: 'Fallido',
    CANCELED: 'Cancelado'
  },
  WITHDRAW_TYPE: {
    REWARD: 'Recompensa',
    COMMISSION: 'Comisión'
  },
  TRADING_JOURNAL_SORT: {
    OPEN_TIME_ASC: 'Hora de Apertura ↑',
    OPEN_TIME_DESC: 'Hora de Apertura ↓',
    ORDER_TYPE_ASC: 'Tipo de Orden ↑',
    ORDER_TYPE_DESC: 'Tipo de Orden ↓',
    VOLUME_ASC: 'Volumen ↑',
    VOLUME_DESC: 'Volumen ↓',
    CLOSE_TIME_ASC: 'Hora de Cierre ↑',
    CLOSE_TIME_DESC: 'Hora de Cierre ↓',
    PROFIT_ASC: 'Beneficio ↑',
    PROFIT_DESC: 'Beneficio ↓',
    DURATION_ASC: 'Duración ↑',
    DURATION_DESC: 'Duración ↓'
  }
}

export default {
  ...TEXTS,
  ENUMS,
  BACK_ORIGIN_IFRAME_KEYS
}
