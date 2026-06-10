import React, { useEffect, useState } from 'react';
import '../assets/style/Layout.less';
import '../assets/style/Gnbstyle.less';
import '../assets/style/AccountStyle.less';
import MenuView from './MenuView';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { Dropdown, Menu } from 'antd';
import { clearPrincipal } from '../data/auth';

const menuData = [
  {
    key: 'sl',
    title: '매출정산',
    items: [
      { bullet: '일대', item: '일매출 대사', link: '/SL_0100' },
      { bullet: '일마', item: '일매출 마감', link: '/SL_0200' },
      { bullet: '월마', item: '월매출 마감', link: '/SL_0300' },
      { bullet: '일내', item: '일대사 내역조회', link: '/SL_0401' },
    ],
  },
  {
    key: 'bd',
    title: '채권정산',
    items: [
      { bullet: '채거', item: '채권 거래대사', link: '/BD_0100' },
      { bullet: '일예', item: '일채권 예정마감', link: '/BD_0200' },
      { bullet: '정건', item: '정산대사 건별 내역조회', link: '/BD_0300' },
      { bullet: '정수', item: '정산대사 수수료 내역조회', link: '/BD_0400' },
      { bullet: '일확', item: '일채권 확정마감', link: '/BD_0500' },
      { bullet: '월마', item: '월채권 마감', link: '/BD_0600' },
      { bullet: '거내', item: '거래대사 내역조회', link: '/BD_0700' },
      { bullet: '일내', item: '일채권 확정마감 내역조회', link: '/BD_0800' },
    ],
  },
  {
    key: 'co',
    title: '비용정산',
    items: [
      { bullet: '적내', item: '적립금 내역조회', link: '/CO_0100' },
      { bullet: '쿠내', item: '쿠폰 내역조회', link: '/CO_0103' },
    ],
  },
  {
    key: 'sy',
    title: '시스템',
    items: [
      { bullet: '계관', item: '계정 관리', link: '/SY_0100' },
      { bullet: '공관', item: '권한그룹 관리', link: '/SY_0105' },
      { bullet: '공관', item: '공통코드 관리', link: '/SY_0107' },
      { bullet: '다관', item: '다운로드 관리', link: '/SY_0010' },
    ],
  },
];

const BasicLayout = ({ title, children }) => {
  const { principal } = useSelector((s) => s.auth, shallowEqual);
  const dispatch = useDispatch();

  const menu = (
    <Menu>
      <Menu.Item>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.antgroup.com"
        >
          정보수정
        </a>
      </Menu.Item>
      <Menu.Item>
        <a
          onClick={() => {
            dispatch(clearPrincipal());
          }}
        >
          로그아웃
        </a>
      </Menu.Item>
    </Menu>
  );

  return (
    <div className={'basic-layout'}>
      <MenuView data={menuData} />
      <section>
        <div>
          <header className={'layout-header'}>
            <h1>{title}</h1>
            <div className={'user-setting'}>
              <button className={'ellipse'}>
                <img src="/img/icon_sy_on.png" />
              </button>
              <Dropdown overlay={menu}>
                <button className={'profile'}>
                  <div className={'ellipse'}>
                    <img src="/img/icon_user.png" />
                  </div>
                  <span>{principal.username}</span>
                  <img className={'arrow'} src="/img/arr_profile.png" />
                </button>
              </Dropdown>
            </div>
          </header>
          {children}
        </div>
      </section>
    </div>
  );
};

export default BasicLayout;
