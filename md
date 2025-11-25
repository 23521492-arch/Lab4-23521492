Lab 4: Intermediate React

MSc. Tran Vinh Khiem

React Intermediate: Exercises

Section 1: The useEffect Hook

1.1. Conceptual Questions: The Effect Lifecycle

1.  In your own words, what is the primary purpose of the useEffect hook? Why is it described

as an "escape hatch" for synchronizing with "external systems"? 1

2.  Explain the "lifecycle" of an Effect (start/stop synchronizing) and how it fundamentally
differs from the class component lifecycle (componentDidMount, componentDidUpdate,
componentWillUnmount). 3

3.  Why does React's Strict Mode intentionally run setup and cleanup functions twice on the

initial mount in development? What kind of bugs is this designed to expose? 6

1.2. Practical Exercise: Dependency Arrays

For each scenario below, state what you would pass as the second argument (the dependency
array) to useEffect and explain why: 7

●  Scenario A: You want to fetch user data from an API, but only once when the component

first mounts.

●  Scenario B: You have a Timer component that needs to re-run its logic every time the

component re-renders. (Note: This is rarely correct, but a valid scenario to understand).
●  Scenario C: You have a UserProfile component that needs to fetch new data only when the

userId prop changes.

1.3. Practical Exercise: The Cleanup Function

Create a component called MouseTracker.

1.  This component should use useEffect to add a 'mousemove' event listener to the window

object when it mounts. 13

2.  The event listener's callback function should log the e.clientX and e.clientY coordinates to

the console.

3.  Key Requirement: Implement the useEffect cleanup function. This function must remove

the 'mousemove' event listener from the window object to prevent a memory leak when the
component unmounts. 1

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

Section 2: The useRef Hook

2.1. Practical Exercise: DOM Reference

Create a component UncontrolledLogin.

1.  Import and call useRef to create usernameRef. 18
2.  Render a form with a text <input> and a <button type="submit">.
3.  Attach the usernameRef to the <input> element using the ref attribute. 18
4.  Create a handleSubmit function for the form. Inside this function, preventDefault() the
event and then alert() the value from the input by accessing usernameRef.current.value.

2.2. Conceptual Questions: useRef vs. useState

1.  What are the two primary differences between useRef and useState regarding component

re-renders and value updates (synchronous vs. asynchronous)? 1

2.  Explain why useRef is the correct tool for storing a setInterval ID, while useState would be

inefficient. 28

3.  What is the "cardinal rule" for when to use useState vs. when to use useRef? (Hint: It

involves whether the data is used for rendering). 28

Section 3: Data Fetching Strategies

3.1. Conceptual Questions: fetch vs. axios

1.  Describe two key differences between the native fetch API and the axios library. Focus on

JSON parsing and error handling. 31

2.  With the fetch API, a 404 "Not Found" error does not trigger the .catch() block. How

must you manually check for HTTP errors when using fetch? 37

3.2. Practical Exercise: Loading and Error States

Create a component called PostFetcher.

1.  Create three state variables: data (default null), loading (default true), and error (default

null). 38

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

2.  Use useEffect to fetch data from a public API (e.g.,

https://jsonplaceholder.typicode.com/posts/1) when the component mounts. 41

3.  Inside your async fetch function, implement the full state flow:

○  Set setLoading(true) just before the request (though it's already true, this is good

practice for re-fetching).

In a try block: make the request. On success, call setData(response) and setError(null).

In a catch block: call setError(error) and setData(null).

In a finally block: call setLoading(false).

○

○

○

4.  In your component's JSX, use conditional rendering to display the correct UI for each

state:

○

○

○

If loading is true, render <div>Loading...</div>.

If error is not null, render <div>Error: {error.message}</div>.

If data is not null, render <h1>{data.title}</h1>.

Section 4: Architecting Forms

4.1. Practical Exercise: Controlled Components

Create a ControlledSignup component.

1.  Use useState to create a single state object: const = useState({ email: '', password: '' });.
2.  Render a <form> with two <input> fields (one for email, one for password).
3.  Make this a controlled component:

○  Each <input> must have its value prop tied to the state (e.g.,

value={formData.email}). 42

○  Each <input> must have a name attribute matching the state key (e.g.,

name="email"). 45

○  Create a single handleChange function. This function should use the event.target.name
and event.target.value to dynamically update the correct key in the formData state
object. 3

4.  Add an onSubmit handler to the <form> that prevents the default submission and logs the

formData state object to the console. 46

4.2. Conceptual Questions: Controlled vs. Uncontrolled

1.  What is the "single source of truth" for an input's value in a Controlled Component? 42
2.  What is the "single source of truth" for an input's value in an Uncontrolled Component? 42
3.  What is the modern, preferred way to get the values from an Uncontrolled form upon

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

submission? (Hint: It's not useRef). 42

4.  List one pro and one con for using Controlled components. 42

Section 5: React Router v6

5.1. Practical Exercise: Basic Setup

(This exercise assumes a project setup with React Router installed: npm install react-router-
dom)

1.  In your main.jsx, import createBrowserRouter and RouterProvider. 50
2.  Create a router configuration array.
3.  Define two routes:

○  path: "/" with element: <Home />
○  path: "/about" with element: <About />

4.  Create placeholder Home and About components.
5.  In Home, add a <Link> component that navigates to /about. 52
6.  In About, add a <button> with an onClick handler that uses the useNavigate hook to

navigate back to /. 38

5.2. Practical Exercise: Nested Routes & Dynamic Params

1.  Modify your router from 5.1. Create a root layout component (e.g., <Layout />) that

renders a navigation bar and an <Outlet /> component. 60

2.  Make the / route render the <Layout />.
3.  Move the Home and About routes into a children array under the / route.
4.  Add a new dynamic route to the children array: path: "users/:userId". This route should

render a <UserProfile /> component. 66

5.  Inside the <UserProfile /> component, use the useParams hook to read the userId from

the URL and display it (e.g., <h1>Profile for User: {userId}</h1>). 66

6.  Inside the <Home /> component, add a <Link> that navigates to /users/123.

5.3. Conceptual Questions: Protected Routes

1.  Describe the simple, common pattern for creating a <ProtectedRoute /> wrapper

component using <Outlet /> and <Navigate />. 70

2.  What is the "race condition" problem this simple pattern creates when used with modern

data loaders in React Router? 74

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

Section 6: The Context API

6.1. Conceptual Questions: Prop Drilling

1.  What is "prop drilling" and why is it considered a problem in React development? 76
2.  Context is not a "silver bullet." For what type of state is Context a poor choice, and why?

(Hint: performance). 79

6.2. Practical Exercise: Implementing Context

You will create a simple light/dark mode theme switcher.

1.  Create: In a new file (ThemeContext.js), use createContext to create and export a

ThemeContext. The default value can be 'light'. 76

2.  Provide: In your App.jsx component:

○  Create a useState variable const = useState('light');.
○  Wrap your application's content with <ThemeContext.Provider value={theme}>. 85
○  Add a button that calls setTheme to toggle the theme state between 'light' and 'dark'.

3.  Consume: Create a deeply nested component (e.g., App > Dashboard > Toolbar >

Button). Inside the Button component:

Import the ThemeContext.

○
○  Use the useContext hook to read the theme: const theme =

useContext(ThemeContext);. 89

○  Render a <button> whose className is dynamic based on the theme (e.g.,

className={\button-${theme}`}`).

Section 7: Custom Hooks

7.1. Conceptual Questions: Custom Hook Rules

1.  What are the two mandatory naming conventions for a function to be considered a custom

hook? 93

2.  What is the key difference between sharing logic with a custom hook and sharing state? If
two components call the same useCustomHook, do they share the same state variables? 95

7.2. Practical Exercise: Create useLocalStorage

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

Create a custom hook useLocalStorage(key, initialValue). This hook will be similar to useState

but will also sync its value with the browser's localStorage.

1.  Create the hook useLocalStorage(key, initialValue).
2.  Inside the hook, use useState. For its initial value, provide a function that:

○  Tries to get the item from localStorage using the key. 99
○

If the item exists, JSON.parse it and return it.

○

If it doesn't exist (or an error occurs), return initialValue.

3.  Create a new setter function (e.g., setValue) that wraps the original setStoredValue from

useState. This new function should:
○  Call setStoredValue(newValue).
○  Also call window.localStorage.setItem(key, JSON.stringify(newValue)). 99

4.  Return the [storedValue, setValue] array, just like useState. 100
5.  Use your hook: In a component, use your hook to create a persistent counter: const [count,

setCount] = useLocalStorage('myCounter', 0);. Render the count and a button to
increment it. Verify that the count persists after a page refresh. 101

Part 8: Capstone Project - "BlogDash"

Goal: Create a small, multi-page blog dashboard that integrates all the concepts from this
module.

Components & Concepts to Use:

1.  React Router Setup:

○  Set up createBrowserRouter with 3 routes: / (Login page), /dashboard (main layout),

and /dashboard/post/:postId (dynamic route). 28

2.  Global State (Context):

○  Create an AuthContext that provides an isAuthenticated boolean and a login function.

85

○  Wrap your entire application in this AuthProvider.
○  The / (Login) page should consume this context and call the login function when a

"Log In" button is clicked. The login function should set isAuthenticated to true and
use useNavigate to redirect to /dashboard. 38

3.  Protected Routes:

○  Create a <ProtectedRoute /> component.
○

It should consume AuthContext.

Lab 4: Intermediate React

MSc. Tran Vinh Khiem

○

○

○

If isAuthenticated is true, it renders <Outlet />.
If isAuthenticated is false, it uses <Navigate to="/" replace />. 70

In your router setup, wrap the /dashboard route and its children with this

ProtectedRoute component.
4.  Data Fetching & Loading States:

○  Create a useFetch custom hook (as in exercise 7.3) that manages data, loading, and

error states. 103

○  The /dashboard component should use this hook to fetch a list of posts (e.g.,

https://jsonplaceholder.typicode.com/posts).

It should display a "Loading..." message, an error, or the list of posts.

○
○  The list of posts should be <Link> components pointing to their dynamic routes (e.g.,

/dashboard/post/1).
5.  Dynamic Routes & useParams:

○  The /dashboard/post/:postId route should render a PostDetail component.
○  PostDetail should use useParams to get the postId. 66
○

It should then use your useFetch hook again to fetch data for that specific post (e.g.,

https://jsonplaceholder.typicode.com/posts/${postId}).

○

It should also display its own loading/error/data states.

6.  useRef (Bonus):

○  On the / (Login) page, use useRef to create a ref for the username <input>. 18
○  Use useEffect with an empty dependency array (``) to call .focus() on this input ref

when the Login page first mounts. 28