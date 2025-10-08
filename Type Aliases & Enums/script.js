// Q3
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["user"] = 1] = "user";
    Role[Role["guest"] = 2] = "guest";
})(Role || (Role = {}));
// Q4
function access(e) {
    switch (e) {
        case Role.Admin:
            console.log("Full access");
            break;
        case Role.user:
            console.log("Edit or View");
            break;
        case Role.guest:
            console.log("Only view");
            break;
        default:
            console.log("Invalid access");
            break;
    }
}
access(Role.user);
access(Role.Admin);
access(Role.guest);
