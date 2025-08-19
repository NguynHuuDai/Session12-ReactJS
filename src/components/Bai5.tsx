const user = {
  firstName: "Nguyễn",
  lastName: "Hữu Hiếu",
};

function FormatName() {
  return (
    <b>
      Họ và tên: {user.firstName} {user.lastName}
    </b>
  );
}

export default FormatName;
