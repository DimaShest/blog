export const getUserLogin = (userId) =>
	fetch(`http://localhost:3005/users?id=${userId}`)
		.then((loadedUser) => loadedUser.json())
		.then(([loadedUser]) => loadedUser && loadedUser.login);
