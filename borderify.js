const dummyData = {
	orderId: "14642",
	eventName: "InFYInite",
	location: "MG Auditorium",
	startDate: "2026-02-19",
	endDate: "2026-02-25",
	startTime: "12:00",
	endTime: "16:00",
	statusText: "Paid",
	statusClass: "bg-success",
	receiptUrl: browser.runtime.getURL("example.pdf"),
	receiptFilename: "receipt.pdf",
	certificateText: "---",
};

async function downloadReceipt(url, filename = "receipt.pdf") {
	try {
		const response = await fetch(url);
		const blob = await response.blob();

		const downloadUrl = window.URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = downloadUrl;
		link.download = filename;

		document.body.appendChild(link);
		link.click();

		document.body.removeChild(link);
		window.URL.revokeObjectURL(downloadUrl);
	} catch (error) {
		console.error("Download failed:", error);
		window.open(url, "_blank");
	}
}

document.body.style.border = "5px solid red";

const container = document.evaluate(
	"/html/body/div[3]",
	document,
	null,
	XPathResult.FIRST_ORDERED_NODE_TYPE,
	null
).singleNodeValue;

if (container) {
	const tbody = container.querySelector(
		".card-body table.table.table-bordered.align-middle.text-center tbody"
	);

	if (tbody) {
		const receiptSelector = `a[href="${dummyData.receiptUrl}"]`;
		const hasReceipt = tbody.querySelector(receiptSelector);

		if (!hasReceipt) {
			const dummyRowHtml = `
				<tr>
					<td>
						<strong>ORDER ID</strong>
						<p>${dummyData.orderId}</p>
						<h5 class="fw-bold text-success">${dummyData.eventName}</h5>
					</td>

					<td>
						<i class="bx bx-map text-primary fs-2"></i>
						<p class="mt-2">${dummyData.location}</p>
					</td>

					<td>
						<span>
							<i class="bx bx-calendar text-danger fs-2"></i>
							<p class="mt-2">${dummyData.startDate}</p>
					</td>

					<td>
						<i class="bx bx-time text-info fs-2"></i>
						<p class="mt-2">${dummyData.startTime}</p>To
						<p class="mt-2">${dummyData.endTime}</p>
					</td>

					<td>
						<i class="bx bx-credit-card text-secondary fs-2"></i>
						<p class="mt-2">
							<span class="badge ${dummyData.statusClass}">${dummyData.statusText}</span>
						</p>
					</td>

					<td>
						<strong>RECEIPT</strong>
						<p class="mt-2">
							<span>
								<a href="${dummyData.receiptUrl}"  class="btn btn-outline-primary btn-sm" download>
									<i class="bx bx-download"></i> Receipt
								</a>
							</span>
						</p>
					</td>

					<td>
						<strong>CERTIFICATE</strong>
						<p class="mt-2">
							<span>${dummyData.certificateText}</span>
						</p>
					</td>
				</tr>
			`;

			tbody.insertAdjacentHTML("beforeend", dummyRowHtml);

			const receiptLink = tbody.querySelector(receiptSelector);
			if (receiptLink) {
				receiptLink.addEventListener("click", (event) => {
					event.preventDefault();
					downloadReceipt(dummyData.receiptUrl, dummyData.receiptFilename);
				});
			}
		}
	}
}



