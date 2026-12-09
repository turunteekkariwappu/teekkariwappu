import React, { Component } from 'react';
import AppNavbar from './components/AppNavbar';
import AdminMainView from './components/AdminMainView'
import { Container } from 'reactstrap';

import { Provider } from 'react-redux';
import store from './store';

import {
  BrowserRouter as Router,
  Switch,
  Route,
} from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import MainView from './components/MainView';
import PublicNavbar from './components/PublicNavbar';
import BoardView from './components/BoardView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';

class App extends Component {

  render() {

    return (
      <Provider store={store}>
        <Router>
          <Switch>
            <Route path="/admin">
              <div className='App'>
                <AppNavbar />
                <Container>
                  <AdminMainView />
                </Container>
              </div>
            </Route>
            <Route>
              <div className='App'>
                <PublicNavbar />
                <Switch>
                  <Route exact path="/">
                    <MainView />
                  </Route>
                  <Route exact path="/hallitus">
                    <BoardView />
                  </Route>
                  <Route exact path="/yhteystiedot">
                    <ContactView />
                  </Route>
                  <Route path="/">
                    <MainView />
                  </Route>
                </Switch>
                <Footer />
              </div>
            </Route>
          </Switch>
        </Router>
      </Provider>
    );
  }
}

export default App;