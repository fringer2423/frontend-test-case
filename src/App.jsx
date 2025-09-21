import { Provider } from "react-redux";
import { store } from "./store/store";
import { Header } from "./components/Header/Header";
import { Cart } from "./components/Cart/Cart";
import { ProductsPage } from "./components/Products/ProductsPage";

import "./App.css";

// везде должен быть type script
function App() {
  return (
    <Provider store={store}>
      <div className="app">
        {" "}
        // сделай компонент обертку c двумя пропсами classNames и children b
        оберни два раза тут
        <Header />
        <div className="main-content">
          {" "}
          // и тут
          <ProductsPage />
          <Cart />
        </div>
      </div>
    </Provider>
  );
}

export default App;

// установи и настрой линтер базовой и prettier базовые правила
