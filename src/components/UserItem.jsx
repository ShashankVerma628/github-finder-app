import { Link } from "react-router-dom";
import { avatar } from "./format";

function UserItem({ user: { login, avatar_url, type } }) {
  return (
    <li>
      <Link className="user-item" to={`/user/${login}`} state={{ fromSearch: true }}>
        <img src={avatar(avatar_url, 96)} alt="" width="48" height="48" loading="lazy" />
        <span className="user-item-text">
          <span className="user-item-login">{login}</span>
          {type === "Organization" && <span className="muted">Organization</span>}
        </span>
      </Link>
    </li>
  );
}

export default UserItem;
