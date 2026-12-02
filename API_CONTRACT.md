// Request: POST /api/v1/simulations (Header: Authorization: Bearer <token>)
{
  "scenario_name": "Lech lan Bac-Nam",
  "arrival_rates": { "north": 0.45, "south": 0.45, "east": 0.10, "west": 0.10 },
  "steps": 200,
  "seed": 42
}

// Response (201 Created)
{
  "run_id": 1,
  "metrics": {
    "baseline": { "avg_wait_time": 18.4, "total_passed": 142, "max_queue": 19 },
    "rl":       { "avg_wait_time": 11.2, "total_passed": 176, "max_queue": 11 },
    "wait_time_reduction_pct": 39.13
  },
  "frames": [
    {
      "step": 0,
      "baseline": {
        "phase": "NS_GREEN", 
        "queues": { "north": 3, "south": 2, "east": 1, "west": 0 }
      },
      "rl": {
        "phase": "NS_GREEN",
        "queues": { "north": 3, "south": 2, "east": 1, "west": 0 }
      }
    }
  ]
}