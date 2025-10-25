import Nav from "./Nav";
const Header = () => {
    return (
        <header style={{
            backgroundColor: "#4caf50", padding: "10px", textAlign: "center"
            , color: "white"
        }}>

            <h1>Bienvenidos a mi App React</h1>
            <Nav />

        </header>
    );
}
export default Header;