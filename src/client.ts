import jayson from 'jayson';

// create a client
const client = jayson.Client.http({
  port: 3000
});


client.request('greet_js', ["anyway"], function(err, response) {
  if(err) throw err;
  console.log(response); // 2
});

client.request('greet_rs', ["anyway"], function(err, response) {
  if(err) throw err;
  console.log(response); // 2
});