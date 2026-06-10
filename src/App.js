import './App.less';
import './assets/style/Auth.less';

import React, { useEffect, useMemo, useState } from 'react';
import {
  BrowserRouter as Router,
  Route,
  Switch,
  useLocation,
} from 'react-router-dom';
import { Provider, shallowEqual, useDispatch, useSelector } from 'react-redux';
import { Routes, Types } from './nav/Routes';
import AuthLayout from './nav/AuthLayout';
import PopupLayout from './nav/PopupLayout';
import BasicLayout from './nav/BasicLayout';
import UI from './pages/UI';
import store from './data';
import { me } from './data/auth';

const Container = (props) => {
  const match = useLocation();
  const dispatch = useDispatch();
  const { principal } = useSelector((s) => s.auth, shallowEqual);
  const [loading, setLoading] = useState(true);

  const pages = useMemo(() => {
    const pages = Routes.filter((v) =>
      [Types.C, Types.O].includes(v.type),
    ).filter((v) => (!!principal && !v.public) || (!principal && v.public));
    pages.sort((x, y) => {
      const r1 = x.default ? 1 : 0;
      const r2 = y.default ? 1 : 0;
      return r1 > r2 ? 1 : r1 < r2 ? -1 : 0;
    });
    return pages;
  }, [principal]);

  const [Layout, currentPage] = useMemo(() => {
    let key = match.pathname.substring(1);
    if (!pages.find((v) => v.key === key)) key = '';
    const page = pages.find((v) => v.key === key || (v.default && !key));

    let LayoutFC = React.Fragment;
    if (page) {
      if (page.public || !principal) {
        LayoutFC = AuthLayout;
      } else if (page.type === Types.O) {
        LayoutFC = PopupLayout;
      } else if (page.type === Types.C) {
        LayoutFC = BasicLayout;
      }
    }
    console.log(pages, key);

    return [LayoutFC, page];
  }, [match.pathname, pages]);

  useEffect(() => {
    const loadData = async () => {
      dispatch(me());
    };
    loadData()
      .catch(console.warn)
      .then(() => setLoading(false));
  }, []);

  if (loading) {
    return <div>...</div>;
  }

  return (
    <Layout title={currentPage?.title}>
      <Switch>
        <Route path={'/ui'}>
          <UI />
        </Route>
        {pages?.map((page) => {
          const Component = page.component;
          const path = [`/${page.key}`];
          if (page.default) path.push('/');

          return (
            <Route key={page.key} path={path}>
              <Component />
            </Route>
          );
        })}
      </Switch>
    </Layout>
  );
};

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Container />
      </Router>
    </Provider>
  );
}

export default App;
