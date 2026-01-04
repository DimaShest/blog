export const deleteSession = (hashId) =>
	fetch(`http://localhost:3005/sessions/${hashId}`, {
		method: 'DELETE',
	});
