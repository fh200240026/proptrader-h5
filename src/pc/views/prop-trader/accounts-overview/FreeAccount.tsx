import { getAccountList, updateShowState } from '@/services/ftmo';
import { KeyOutlined, LineChartOutlined } from '@ant-design/icons';
import { FormattedMessage, history, useIntl } from '@umijs/max';
import { Button, Card, Space, Spin, Switch, message } from 'antd';
import { createStyles } from 'antd-style';
import { useEffect, useState } from 'react';
import Credentials from './components/Credentials';
import { $t } from '@/utils/locale';

const useStyles = createStyles(() => {
  return {
    optionTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 16,
      display: 'flex',
      alignItems: 'center',
    },
    accountCard: {
      marginBottom: 24,
      ['.login']: {
        marginBottom: 16,
        fontSize: 16,
      },
      ['.info']: {
        marginBottom: 16,
      },
      ['.footer']: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
      },
      ['.loginType']: {
        display: 'inline-block',
        padding: '2px 6px',
        fontSize: '12px',
        lineHeight: '18px',
        color: '#1d4752',
        borderRadius: '2px',
        backgroundColor: 'rgba(29, 29, 31, .06)',
        marginLeft: '10px',
        height: 'max-content',
        ['&.step1']: {
          backgroundColor: '#057487',
          color: '#fff',
        },
        ['&.step2']: {
          backgroundColor: '#034D59',
          color: '#fff',
        },
        ['&.step3']: {
          backgroundColor: '#E35628',
          color: '#fff',
        },
      },
    },
  };
});

const _C: React.FC = () => {
  const { styles } = useStyles();
  const [data, setData] = useState<any>([]);
  const intl = useIntl();

  const init = async () => {
    const { code, data: list } = await getAccountList();
    if (code !== '0000') return;
    setData(list?.list || []);
  };

  useEffect(() => {
    init();
  }, []);

  const [loading, setLoading] = useState(false);
  const handleChangeVisible = async (val: boolean, item: any) => {
    try {
      setLoading(true);
      const { code } = await updateShowState({
        data: {
          login: item.login,
          showState: val ? 1 : 0,
        },
      });
      if (code !== '0000') return;
      message.success(intl.formatMessage({ id: 'pages.TIPS.SUCCESS', defaultMessage: '操作成功' }));
      init();
    } finally {
      setLoading(false);
    }
  };

  const handleGoDetail = (item: any) => {
    history.push(`/propTrader/accounts/detail?login=${item.login}`);
  };

  const [open, setOpen] = useState(false);
  const [id, setId] = useState<any>(null);
  const handleChangeOpen = (id: number) => {
    setOpen(true);
    setId(id);
  };
  return data.length > 0 ? (
    <Spin spinning={loading}>
      {data.map((item: any) => (
        <Card className={styles.accountCard}>
          <div className="login">
            <FormattedMessage id="pages.ftmo.login" defaultMessage="Login" />: {item.login}
            <span className={`loginType ${item.type === 1 ? `step${item.step}` : ''}`}>
              {item.typeStr}
            </span>
          </div>
          <div className="info">
            <span style={{ color: '#a2acbd' }}>
              <FormattedMessage id="pages.ftmo.balance" defaultMessage="Balance" />
            </span>
            : {item.balance}
            {/* <span style={{ color: '#a2acbd', marginLeft: 24 }}>
              <FormattedMessage id="pages.ftmo.end" defaultMessage="End" />
            </span>
            : {item.expiredDateStr} */}
            <span style={{ color: '#a2acbd', marginLeft: 24 }}>
              <FormattedMessage id="pages.ftmo.Result" defaultMessage="Result" />
            </span>
            :&nbsp;
            <span style={{ color: item.taskState === 1 ? '#e35728' : '' }}>
              {item.taskStateStr}
            </span>
            <span style={{ color: '#a2acbd', marginLeft: 24 }}>
              <FormattedMessage id="pages.ftmo.challenge.type" defaultMessage="Challenge Type" />
            </span>
            :&nbsp;
            <span>
              {item.challengeType === 3
                ? $t('pages.ftmo.instant')
                : item.challengeType === 1
                ? $t('pages.ftmo.step1')
                : $t('pages.ftmo.step2')}
            </span>
          </div>
          <div className="footer">
            <Space className="btn">
              <Button onClick={() => handleChangeOpen(item.login)}>
                <KeyOutlined style={{ marginRight: 5 }} />
                <FormattedMessage id="pages.ftmo.Credentials" defaultMessage="Credentials" />
              </Button>
              <Button onClick={() => handleGoDetail(item)}>
                <LineChartOutlined style={{ marginRight: 5 }} />
                <FormattedMessage id="pages.ftmo.Detail" defaultMessage="Detail" />
              </Button>
            </Space>

            <span style={{ whiteSpace: 'nowrap', margin: '5px 0' }}>
              <FormattedMessage id="pages.ftmo.Visible" defaultMessage="Visible" />：
              <Switch
                value={item.showState === 1}
                onChange={(val) => handleChangeVisible(val, item)}
              ></Switch>
            </span>
          </div>
        </Card>
      ))}

      <Credentials open={open} setOpen={setOpen} id={id} />
    </Spin>
  ) : null;
};

export default _C;
