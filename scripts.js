/*******************************
 * ROLE MANAGEMENT
 *******************************/
let isHR = false;

function toggleRole() {
  isHR = document.getElementById("hrToggle").checked;
  roleText.textContent = `Current Role: ${isHR ? "HR" : "Employee"}`;
  renderLeaves();
}

/*******************************
 * HR DATA (JS STORAGE)
 *******************************/
const hrData = {
  events: [
    { id: 1, title: "Annual Day", date: "2026-03-15", location: "Main Auditorium" },
    { id: 2, title: "Team Outing", date: "2026-04-10", location: "Resort" }
  ],

  leaveRequests: [
    {
      id: 101,
      employeeName: "Rahul",
      leaveType: "Medical",
      fromDate: "2026-02-20",
      toDate: "2026-02-22",
      reason: "Fever",
      status: "Pending"
    },
    {
      id: 102,
      employeeName: "Anjali",
      leaveType: "Casual",
      fromDate: "2026-03-01",
      toDate: "2026-03-01",
      reason: "Personal Work",
      status: "Approved"
    }
  ],

  meetings: [
    {
      id: 201,
      title: "Project Review",
      date: "2026-02-25",
      time: "10:30",
      platform: "Conference Room A"
    }
  ]
};

/*******************************
 * INITIAL LOAD
 *******************************/
window.onload = () => {
  renderEvents();
  renderLeaves();
  renderMeetings();
};

/*******************************
 * EVENTS
 *******************************/
function renderEvents() {
  eventList.innerHTML = "";
  hrData.events.forEach(e => {
    eventList.innerHTML += `<li>${e.title} | ${e.date}</li>`;
  });
}

function addEvent() {
  if (!eventTitle.value || !eventDate.value) return;

  hrData.events.push({
    id: Date.now(),
    title: eventTitle.value,
    date: eventDate.value,
    location: "Office"
  });

  renderEvents();
  eventTitle.value = "";
  eventDate.value = "";
}

/*******************************
 * LEAVE REQUESTS
 *******************************/
function renderLeaves() {
  leaveList.innerHTML = "";

  hrData.leaveRequests.forEach(l => {
    let statusClass =
      l.status === "Approved" ? "status-approved" :
      l.status === "Rejected" ? "status-rejected" :
      "status-pending";

    const li = document.createElement("li");

    li.innerHTML = `
      <b>${l.employeeName}</b> (${l.leaveType})<br>
      ${l.fromDate} → ${l.toDate}<br>
      Reason: ${l.reason}<br>

      <span class="status ${statusClass}">${l.status}</span>

      ${isHR && l.status === "Pending" ? `
        <div class="action-btns">
          <button class="approve" onclick="confirmAction(${l.id}, 'Approved')">Approve</button>
          <button class="reject" onclick="confirmAction(${l.id}, 'Rejected')">Reject</button>
        </div>
      ` : ""}
    `;

    leaveList.appendChild(li);
  });
}

function requestLeave() {
  if (!empName.value || !leaveReason.value) return;

  hrData.leaveRequests.push({
    id: Date.now(),
    employeeName: empName.value,
    leaveType: "Casual",
    fromDate: "2026-03-10",
    toDate: "2026-03-10",
    reason: leaveReason.value,
    status: "Pending"
  });

  renderLeaves();
  empName.value = "";
  leaveReason.value = "";
}

/*******************************
 * CONFIRMATION + UPDATE
 *******************************/
function confirmAction(id, status) {
  if (!isHR) {
    alert("Only HR can approve or reject leaves!");
    return;
  }

  const confirmMsg = `Are you sure you want to ${status} this leave?`;
  if (confirm(confirmMsg)) {
    updateLeave(id, status);
  }
}

function updateLeave(id, status) {
  const leave = hrData.leaveRequests.find(l => l.id === id);
  if (leave) leave.status = status;
  renderLeaves();
}

/*******************************
 * MEETINGS
 *******************************/
function renderMeetings() {
  meetingList.innerHTML = "";
  hrData.meetings.forEach(m => {
    meetingList.innerHTML += `<li>${m.title} | ${m.date} | ${m.time}</li>`;
  });
}

function addMeeting() {
  if (!meetingTitle.value || !meetingDate.value || !meetingTime.value) return;

  hrData.meetings.push({
    id: Date.now(),
    title: meetingTitle.value,
    date: meetingDate.value,
    time: meetingTime.value,
    platform: "Conference Room"
  });

  renderMeetings();
  meetingTitle.value = "";
  meetingDate.value = "";
  meetingTime.value = "";
}