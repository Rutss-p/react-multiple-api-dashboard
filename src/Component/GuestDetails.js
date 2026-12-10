function GuestDetails({ guestName, setGuestName }) {

    return (
        <input
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Enter the guest name"
        />
    )

}
export default GuestDetails;