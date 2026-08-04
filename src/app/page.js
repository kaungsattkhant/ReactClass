import Image from "next/image";
import styles from "./page.module.css";
import Profile  from "./components/Profile";
import { AnotherProfile } from "./components/Profile";
import ItemList from "./components/list/ItemList";
import TodoListDemo from "./components/list/TodoListDemo";
import Counter from "./components/Counter";
import CustomButtonDemo from "./components/CustomButtonDemo";
import TabDemo from "./components/tab/TabDemo";
import TodoListWithReducer from "./components/reducer/TodoListWithReducer";
import TodoReducerWithContext from "./components/context/TodoReducerWithContext";
import FilterableProductTable from "./components/product/FilterableProductTable";
import WaitPromise from "./components/hook/WaitPromise";
import SearchResultDemo from "./components/hook/SearchResultDemo";

export default function Home() {
  //  let profile1 = {
  //    name: "John Wick",
  //    image: "https://randomuser.me/api/portraits/women/47.jpg",
  //  };
  //  let profile2 = {
  //    name: "John Wick",
  //    image: "https://randomuser.me/api/portraits/women/47.jpg",
  //  };
  //  let profile3 = {
  //    name: "John Wick",
  //    image: "https://randomuser.me/api/portraits/women/47.jpg",
  //  };
  return (
    <div className={styles.page}>
      {/* <h1> Hello World </h1> */}
      {/* <Profile profile={profile1} />
      <Profile profile={profile2} />
      <Profile profile={profile3} /> */}
      {/* <h1>Another Profile </h1>
      <AnotherProfile /> */}

      {/* <ItemList items={["item1", "item2", "item3"]} /> */}
      {/* <TodoListDemo /> */}
      {/* <Counter /> */}
      {/* <CustomButtonDemo /> */}
      {/* <TabDemo /> */}
      {/* <TodoListWithReducer /> */}
      {/* <TodoReducerWithContext /> */}
      {/* <FilterableProductTable /> */}
      {/* {<WaitPromise />} */}
      <SearchResultDemo />
    </div>
  );
}
 