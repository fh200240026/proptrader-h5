import enData from '@/locales/en-US/pages';
import { getDownloadLink } from '@/services/download';
import { getPassword, updateInvestPassword, updateMainPassword } from '@/services/ftmo';
import {
  AndroidFilled,
  AppleFilled,
  ChromeOutlined,
  DownloadOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  MacCommandFilled,
  WindowsFilled,
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, List, Modal, Space, Typography } from 'antd';
import React, { useEffect, useMemo, useState } from 'react';
import ChangePassword from './ChangePassword';
import openUrl from '@/utils/herf';

const { Paragraph } = Typography;

const _C: React.FC<{ id: any; open: boolean; setOpen: (v: boolean) => void }> = ({
  id,
  open,
  setOpen,
}) => {
  const intl = useIntl();

  const [pasObj, setPasObj] = useState<any>({});
  const data = useMemo(
    () => [
      {
        key: 'login',
        title: intl.formatMessage({
          id: 'pages.ftmo.account.Login',
          defaultMessage: enData['pages.ftmo.account.Login'],
        }),
        value: id,
      },
      {
        key: 'password',
        title: intl.formatMessage({
          id: 'pages.ftmo.account.password',
          defaultMessage: enData['pages.ftmo.account.password'],
        }),
        value: pasObj.passMain,
        tip: intl.formatMessage({
          id: 'pages.ftmo.account.password.tip',
          defaultMessage: enData['pages.ftmo.account.password.tip'],
        }),
      },
      {
        key: 'readOnlyPassword',
        title: intl.formatMessage({
          id: 'pages.ftmo.account.readOnlyPassword',
          defaultMessage: enData['pages.ftmo.account.readOnlyPassword'],
        }),
        value: pasObj.passInvestor,
        tip: intl.formatMessage({
          id: 'pages.ftmo.account.readOnlyPassword.tip',
          defaultMessage: enData['pages.ftmo.account.readOnlyPassword.tip'],
        }),
      },
      {
        key: 'server',
        title: intl.formatMessage({
          id: 'pages.ftmo.account.Server',
          defaultMessage: enData['pages.ftmo.account.Server'],
        }),
        value: 'Vebson-Server',
      },
    ],
    [id, pasObj],
  );

  const initPas = async () => {
    const { code, data } = await getPassword({
      params: {
        login: id,
      },
    });
    if (code !== '0000') return;
    setPasObj(data);
  };

  useEffect(() => {
    open && initPas();
  }, [open]);

  const [isHidden, setIsHidden] = useState(true);
  const [isRPHidden, setIsRPHidden] = useState(true);

  const [downloadList, setDownloadList] = useState<API.DownloadLinkVO>({});
  const [loading, setLoading] = useState(false);
  const init = async () => {
    try {
      setLoading(true);
      const { code, data } = await getDownloadLink();
      if (code !== '0000') return;
      setDownloadList(data);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    init();
  }, []);

  const list = useMemo(
    () => [
      {
        img: <WindowsFilled />,
        label: 'Windows',
        url: downloadList.windows,
      },
      {
        img: <MacCommandFilled />,
        label: 'iphone/iPad',
        url: downloadList.mac,
      },
      {
        img: <AppleFilled />,
        label: 'Mac OS',
        url: downloadList.ios,
      },
      {
        img: <AndroidFilled />,
        label: 'Android/Tablet',
        url: downloadList.android,
      },
      {
        img: <ChromeOutlined />,
        label: 'WEB',
        url: 'https://webtrading.vebson.com/',
      },
    ],
    [downloadList],
  );
  const handleDownload = async (item: any) => {
    openUrl(item.url);
  };
  return (
    <Modal
      title="Login Credentials"
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      width={800}
    >
      <List
        bordered
        dataSource={data}
        renderItem={(item) => (
          <List.Item>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ display: 'inline-block', width: 200 }}>{item.title}: </span>
              <span style={{ marginLeft: 20, display: 'flex', alignItems: 'center' }}>
                {!['password', 'readOnlyPassword'].includes(item.key) ? (
                  <Paragraph
                    copyable
                    style={{
                      marginBottom: 0,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.value}
                  </Paragraph>
                ) : (
                  ''
                )}
                {['password', 'readOnlyPassword'].includes(item.key) && (
                  <>
                    <span
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        item.key === 'password'
                          ? setIsHidden(!isHidden)
                          : setIsRPHidden(!isRPHidden)
                      }
                    >
                      {!isHidden ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                    </span>
                    <span style={{ marginLeft: 5 }}>
                      {(item.key === 'password' && !isHidden) ||
                      (item.key === 'readOnlyPassword' && !isRPHidden)
                        ? item.value
                        : '******'}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        width: 18,
                        overflow: 'hidden',
                      }}
                    >
                      <Paragraph
                        copyable
                        style={{
                          marginBottom: 0,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.value}
                      </Paragraph>
                    </div>
                  </>
                )}
              </span>
            </div>
            <Space>
              {['password', 'readOnlyPassword'].includes(item.key) && (
                <ChangePassword
                  login={id}
                  updateFunc={item.key === 'password' ? updateMainPassword : updateInvestPassword}
                  refresh={initPas}
                />
              )}
            </Space>
          </List.Item>
        )}
      />

      <div style={{ margin: '16px 0', fontSize: 16, fontWeight: 'bold' }}>
        <DownloadOutlined style={{ marginRight: 5 }} />
        MT5
      </div>
      <div style={{ marginTop: 15, display: 'flex', gap: 16 }}>
        {list.map((item) => (
          <Button className="item" type="primary" onClick={() => handleDownload(item)}>
            {item.img} {item.label}
          </Button>
        ))}
      </div>
    </Modal>
  );
};

export default _C;
