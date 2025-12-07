import React from "react";
import { connect } from "react-redux";
import { logout } from "../../redux/actions";
import styles from "./styles.module.css";

function UserProfile({ user, logout }) {
  return (
    <div className={styles.container}>
      <h2>Welcome, {user}!</h2>
      <button className={styles.button} onClick={logout}>
        Log out
      </button>
    </div>
  );
}

const mapState = (state) => ({
  user: state.user,
});

export default connect(mapState, { logout })(UserProfile);
