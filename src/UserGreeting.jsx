//props
function UserGreeting(props){
    return( props.isLoggedIn ? 
        
            <h1>Hello, {props.username}!</h1> :
            <p>Welcome back to your dashboard.</p>
      
    );
}
export default UserGreeting;