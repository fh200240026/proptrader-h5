import { FieldTimeOutlined, FlagOutlined } from '@ant-design/icons';
import { FormattedMessage, history } from '@umijs/max';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token }) => {
  return {
    cardCon: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 24,
    },
    cardItem: {
      padding: '40px 30px 80px',
      backgroundColor: '#fff',
      filter: 'drop-shadow(0px 0px 10px rgba(0, 0, 0, .1))',
      border: ' 1px solid #dee2e6',
      borderRadius: 4,
      width: `calc(50% - 12px)`,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
      [`@media screen and (max-width: ${920}px)`]: {
        width: '100%',
        maxWidth: '100%',
        marginBottom: 24,
      },
      ['.icon']: {
        fontSize: 40,
        margin: 30,
      },
      ['.title']: {
        fontSize: 40,
        lineHeight: '60px',
        fontWeight: 'bold',
        marginBottom: 10,
      },
      ['.tag']: {
        padding: '0 16px',
        lineHeight: '26px',
        color: '#ffffff',
        backgroundColor: '#e35728',
        borderRadius: '1000px',
        marginBottom: 30,
      },
      ['.info']: {
        textAlign: 'center',
        fontWeight: 'bold',
        marginBottom: 15,
        fontSize: 14,
      },
      ['.list']: {
        width: '100%',
        padding: 20,
        backgroundColor: '#f4f4f4',
        border: '2px solid #eaeaea',
        marginBottom: 30,
      },
      ['.btn']: {
        position: 'absolute',
        bottom: 40,
        left: '50%',
        transform: 'translateX(-50%)',
        height: 40,
        lineHeight: '40px',
        padding: '0 24px',
        fontWeight: 'bold',
        border: '1px solid #9b9c9d',
        cursor: 'pointer',
      },
    },
    listItem: {
      marginBottom: 10,
      color: '#262729',
      fontSize: 14,
      fontWeight: 600,
      lineHeight: '30px',
      letterSpacing: 0,
      paddingLeft: 50,
      minHeight: 30,
      position: 'relative',
      ['::before']: {
        content: 'url(/images/ftmo/tick.svg)',
        position: 'absolute',
        display: 'inline-flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: 30,
        height: 30,
        top: 'calc(50% - 15px)',
        left: 0,
        borderRadius: 2,
        backgroundColor: '#00c7b4',
      },
    },
  };
});

const _C: React.FC = () => {
  const { styles } = useStyles();

  const freeList = [
    <FormattedMessage
      id="pages.ftmo.free.cardtip1"
      defaultMessage="No eligibility for an Prop Trader Account"
    />,
    <FormattedMessage id="pages.ftmo.free.cardtip2" defaultMessage="14 days" />,
    <FormattedMessage id="pages.ftmo.free.cardtip3" defaultMessage="Basic Account Analysis" />,
    <FormattedMessage id="pages.ftmo.free.cardtip4" defaultMessage="Limited Apps" />,
  ];

  const ftmoList = [
    <FormattedMessage
      id="pages.ftmo.challenge.cardtip1"
      defaultMessage="We provide you with up to $200,000 Prop Trader Account"
    />,
    <FormattedMessage
      id="pages.ftmo.challenge.cardtip2"
      defaultMessage="Prove your trading skills"
    />,
    <FormattedMessage id="pages.ftmo.challenge.cardtip3" defaultMessage="Full Account Analysis" />,
    <FormattedMessage id="pages.ftmo.challenge.cardtip4" defaultMessage="Premium Apps" />,
  ];

  const handleGo = (path: string) => {
    history.push(path);
  };
  return (
    <div className={styles.cardCon}>
      {/* <div className={styles.cardItem}>
        <FieldTimeOutlined className="icon" />
        <div className="title">
          <FormattedMessage id="pages.ftmo.free.title" defaultMessage="Free Trial" />
        </div>
        <div className="tag" style={{ backgroundColor: '#03c7b4' }}>
          <FormattedMessage id="pages.ftmo.free.title" defaultMessage="Master your skills" />
        </div>
        <div className="info">
          <FormattedMessage
            id="pages.ftmo.free.title"
            defaultMessage="Practice your trading without risking anything"
          />
        </div>
        <div className="list">
          {freeList.map((item: any) => (
            <div className={`${styles.listItem}`}>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="btn" onClick={() => handleGo('/propTrader/accounts/free')}>
          <FormattedMessage id="pages.ftmo.free.title" defaultMessage="TRY FOR FREE" />
        </div>
      </div> */}
      <div className={styles.cardItem} style={{ borderColor: '#e35728' }}>
        <FlagOutlined className="icon" />
        <div className="title">
          <FormattedMessage
            id="pages.ftmo.challenge.title"
            defaultMessage="Prop Trader Challenge"
          />
        </div>
        <div className="tag">
          <FormattedMessage
            id="pages.ftmo.challenge.tip"
            defaultMessage="Trade up to $200,000 Prop Trader Account"
          />
        </div>
        <div className="info">
          <FormattedMessage
            id="pages.ftmo.challenge.info"
            defaultMessage="Show us your trading skills. Pass the Evaluation Course and receive the Prop Trader Account!"
          />
        </div>
        <div className="list">
          {ftmoList.map((item: any) => (
            <div className={`${styles.listItem}`}>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div
          className="btn"
          style={{
            backgroundColor: '#e35728',
            borderColor: '#e35728',
            color: '#fff',
            whiteSpace: 'nowrap',
          }}
          onClick={() => handleGo('/propTrader/accounts/start')}
        >
          <FormattedMessage
            id="pages.ftmo.challenge.btn"
            defaultMessage="START Prop Trader CHALLENGE"
          />
        </div>
      </div>
    </div>
  );
};

export default _C;
