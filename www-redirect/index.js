// www.jamadri.fyi sends everyone to jamadri.fyi.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = 'https:';
    url.hostname = 'jamadri.fyi';
    return Response.redirect(url, 301);
  },
};
