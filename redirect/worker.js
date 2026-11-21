// The old robin.ravenburst.com address: sends every visit to the same page on
// thankfinch.ravenburst.com (the app was renamed from Robin to Thankfinch).
export default {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(`https://thankfinch.ravenburst.com${url.pathname}${url.search}`, 301);
  },
};
