import { h, hFragment, hString } from "./h";
import { mountDOM } from "./mount-dom";

// h("form", { class: "login-form", action: "login" }, [
//   h("input", { type: "text", name: "user" }),
//   h("input", { type: "password", name: "pass" }),
//   h("button", { on: { click: login } }, ["Log in"]),
// ]);

// hFragment([
//   h("h1", { class: "title" }, ['My Counter']),
//   h("div", { class: "container" }, [
//     h("button", {}, ["decrement"]),
//     h("span", {}, ["0"]),
//     h("button", {}, ["increment"]),
//   ]),
// ]);

// function lipsum(count) {
//   const text = `Lorem ipsum dolor sit amet, consectetur adipiscing elit,
//     sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
//     enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
//     ut aliquip ex ea commodo consequat.`
//     return hFragment(
//         Array(count).fill(h('p', {}, [text]))
//     )
// }

// function TodoList(todos) {
//     return h('ul', {}, todos.map((todo) => h('li', {}, [todo])))
// }

// function MessageComponent(level, message) {
//     const levelType = {
//         info: 'message--info',
//         warning: 'message--warning',
//         error: 'message--error'
//     }

//     return h('div', {class: `message ${levelType[level]}`}, [
//         h('p', {}, message)
//     ])
// }

// function CreateTodo(state) {

// }

// function TodoItem(todo, i , editingIdxs) {
//     const isEditing = editingIdxs.has(i)
//     return h('li', {}, [
//         isEditing ? TodoInEditMode(todo, i) : TodoInReadMode(todo, i)
//     ])
// }

// function TodoList(state) {
//     return h('ul', {}, state.todos.map((todo, i) => TodoItem(todo, i, state.editingIdxs)))
// }

// function App(state) {
//     return hFragment([
//         h('h1', {}, ['My Todos']),
//         CreateTodo(state),
//         TodoList(state)
//     ])
// }

const vdom = h("form", { class: "login-form", action: "login" }, [
  h("input", { type: "text", name: "user" }),
  h("input", { type: "password", name: "pass" }),
  h("button", { on: { click: login } }, ["Login"]),
]);


const str = hString('OMG')

const vdom = hFragment([
    h('h1', {}, ['Title']),
    h('p', {}, ['Paragraph']),
    h('a', {href: 'https://google.com'}, ['Wikipedia'])
])

mountDOM(vdom, document.body)